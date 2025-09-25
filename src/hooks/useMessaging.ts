import { useState, useEffect, useCallback, useRef } from 'react';
import { Alert } from 'react-native';
import { messagingService } from '@/src/services/messagingService';
import { imageUploadService } from '@/src/services/imageUploadService';
import { supabase } from '@/src/services/supabase';
import {
  Message,
  ConversationWithDetails,
  CreateConversationRequest,
  SendMessageRequest,
  MessagesQuery,
  ConversationsQuery,
  MessageSubscriptionData,
  TypingIndicator,
  TypingSubscriptionData
} from '@/src/types/messaging';
import { useAuth } from '@/src/hooks/useAuth';

interface UseMessagingOptions {
  enableRealtime?: boolean;
  enableTypingIndicators?: boolean;
  autoMarkAsRead?: boolean;
}

// Global subscription tracking to prevent duplicates across hook instances
const globalSubscriptions = new Set<string>();

export const useMessaging = (options: UseMessagingOptions = {}) => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<ConversationWithDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const conversationSubscriptions = useRef<Map<string, () => void>>(new Map());

  const {
    enableRealtime = true,
    enableTypingIndicators = true,
    autoMarkAsRead = true
  } = options;

  // Helper to ensure unique conversations
  const mergeConversations = (existing: ConversationWithDetails[], newConversations: ConversationWithDetails[]) => {
    const merged = [...existing];
    newConversations.forEach(newConv => {
      const existingIndex = merged.findIndex(c => c.id === newConv.id);
      if (existingIndex >= 0) {
        merged[existingIndex] = newConv; // Update existing
      } else {
        merged.push(newConv); // Add new
      }
    });
    return merged;
  };

  // =============================================
  // CONVERSATION MANAGEMENT
  // =============================================

  const loadConversations = useCallback(async (refresh = false) => {
    console.log('📨 useMessaging: loadConversations called', { 
      userId: user?.id?.substring(0, 8) + '...', 
      refresh 
    });
    
    if (!user?.id) {
      console.warn('📨 useMessaging: No user ID, skipping conversation load');
      return;
    }

    try {
      if (refresh) {
        console.log('📨 useMessaging: Setting refresh state...');
        setRefreshing(true);
        setError(null);
      } else {
        console.log('📨 useMessaging: Setting loading state...');
        setLoading(true);
      }

      const query: ConversationsQuery = {
        userId: user.id,
        limit: 20
      };

      console.log('📨 useMessaging: Calling messagingService.getConversations with query:', query);
      const result = await messagingService.getConversations(query);
      console.log('📨 useMessaging: Got result from messagingService:', {
        success: result.success,
        conversationsCount: result.data?.conversations?.length || 0,
        hasMore: result.data?.hasMore,
        error: result.error?.message
      });

      if (result.success && result.data) {
        if (refresh) {
          console.log('📨 useMessaging: Setting conversations (refresh)', result.data.conversations.length, 'items');
          setConversations(result.data.conversations);
        } else {
          console.log('📨 useMessaging: Appending conversations', result.data.conversations.length, 'new items');
          setConversations(prev => mergeConversations(prev, result.data!.conversations));
        }
        setHasMore(result.data.hasMore);
        console.log('📨 useMessaging: Conversations loaded successfully ✅');
      } else {
        console.error('📨 useMessaging: Failed to load conversations:', result.error?.message);
        setError(result.error?.message || 'Failed to load conversations');
      }
    } catch (err: any) {
      console.error('📨 useMessaging: Exception in loadConversations:', err);
      setError(err.message || 'Failed to load conversations');
    } finally {
      setLoading(false);
      setRefreshing(false);
      console.log('📨 useMessaging: loadConversations completed');
    }
  }, [user?.id]);

  const createConversation = useCallback(async (request: CreateConversationRequest) => {
    try {
      const result = await messagingService.createConversation(request);
      
      if (result.success && result.data) {
        setConversations(prev => [result.data!, ...prev]);
        return result.data;
      } else {
        throw new Error(result.error?.message || 'Failed to create conversation');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
      throw error;
    }
  }, []);

  const refreshConversations = useCallback(() => {
    loadConversations(true);
  }, [loadConversations]);

  const loadMoreConversations = useCallback(() => {
    if (!loading && hasMore) {
      loadConversations(false);
    }
  }, [loading, hasMore, loadConversations]);

  // =============================================
  // UNREAD COUNT MANAGEMENT
  // =============================================

  const updateUnreadCount = useCallback(async () => {
    if (!user?.id) return;

    try {
      const count = await messagingService.getUnreadCount(user.id);
      setUnreadCount(count);
    } catch (error) {
      console.error('Failed to update unread count:', error);
    }
  }, [user?.id]);

  // Keep realtime subscriptions in sync with the loaded conversations
  const syncConversationSubscriptions = useCallback((list: ConversationWithDetails[]) => {
    if (!enableRealtime) return;

    const desired = new Set(list.map(c => c.id));

    // Subscribe to new conversations
    for (const conv of list) {
      if (!conversationSubscriptions.current.has(conv.id)) {
        console.log('[useMessaging] Subscribing to conversation', conv.id);
        const unsubscribe = messagingService.subscribeToMessages(
          conv.id,
          (data: MessageSubscriptionData) => {
            console.log('[useMessaging] Message event', { conversationId: conv.id, eventType: data.eventType, id: data.new?.id || data.old?.id });
            if (data.eventType === 'INSERT' && data.new) {
              setConversations(prev => prev.map(item => {
                if (item.id !== conv.id) return item;
                return {
                  ...item,
                  lastMessage: data.new!,
                  lastMessageAt: data.new!.createdAt,
                  unreadCount: data.new!.senderId !== user?.id ? (item.unreadCount || 0) + 1 : item.unreadCount,
                } as ConversationWithDetails;
              }));

              if (data.new!.senderId !== user?.id) updateUnreadCount();
            } else if (data.eventType === 'UPDATE' && data.new) {
              setConversations(prev => prev.map(item => item.id === conv.id && item.lastMessage?.id === data.new!.id
                ? { ...item, lastMessage: data.new! }
                : item
              ));
            }
          }
        );
        conversationSubscriptions.current.set(conv.id, unsubscribe);
      }
    }

    // Unsubscribe from removed conversations
    for (const [id, unsub] of conversationSubscriptions.current.entries()) {
      if (!desired.has(id)) {
        try {
          console.log('[useMessaging] Unsubscribing from conversation', id);
          unsub();
        } catch {}
        conversationSubscriptions.current.delete(id);
      }
    }
  }, [enableRealtime, updateUnreadCount, user?.id]);

  // Function to manually refresh a specific conversation's unread count
  const refreshConversationUnreadCount = useCallback(async (conversationId: string) => {
    if (!user?.id) return;

    try {
      // Get user's participant record for this conversation
      const { data: userParticipant } = await supabase
        .from('conversation_participants')
        .select('last_read_at')
        .eq('conversation_id', conversationId)
        .eq('user_id', user.id)
        .single();

      // Calculate current unread count
      const { data: unreadMessages } = await supabase
        .from('messages')
        .select('id', { count: 'exact' })
        .eq('conversation_id', conversationId)
        .neq('sender_id', user.id)
        .gt('created_at', userParticipant?.last_read_at || new Date(0).toISOString())
        .is('deleted_at', null);

      const unreadCount = unreadMessages?.length || 0;

      // Update the conversation in state
      setConversations(prev => prev.map(conv =>
        conv.id === conversationId
          ? { ...conv, unreadCount }
          : conv
      ));

    } catch (error) {
      console.error('Failed to refresh conversation unread count:', error);
    }
  }, [user?.id]);

  // Sync subscriptions whenever the conversations list changes
  useEffect(() => {
    if (conversations && conversations.length > 0) {
      syncConversationSubscriptions(conversations);
    }
  }, [conversations, syncConversationSubscriptions]);

  // =============================================
  // REAL-TIME SUBSCRIPTIONS
  // =============================================

  const subscribeToConversationUpdates = useCallback((conversationId: string) => {
    if (!enableRealtime) return;

    const unsubscribe = messagingService.subscribeToMessages(
      conversationId,
      (data: MessageSubscriptionData) => {
        if (data.eventType === 'INSERT' && data.new) {
          // Update last message in conversations list
          setConversations(prev => prev.map(conv => {
            if (conv.id === conversationId) {
              return {
                ...conv,
                lastMessage: data.new,
                lastMessageAt: data.new!.createdAt,
                unreadCount: data.new!.senderId !== user?.id ? conv.unreadCount + 1 : conv.unreadCount
              };
            }
            return conv;
          }));

          // Update unread count
          if (data.new.senderId !== user?.id) {
            updateUnreadCount();
          }
        }
      }
    );

    conversationSubscriptions.current.set(conversationId, unsubscribe);
  }, [enableRealtime, user?.id, updateUnreadCount]);

  const unsubscribeFromConversation = useCallback((conversationId: string) => {
    const unsubscribe = conversationSubscriptions.current.get(conversationId);
    if (unsubscribe) {
      unsubscribe();
      conversationSubscriptions.current.delete(conversationId);
    }
  }, []);

  // =============================================
  // CLEANUP
  // =============================================

  useEffect(() => {
    return () => {
      // Cleanup all subscriptions
      for (const unsubscribe of conversationSubscriptions.current.values()) {
        unsubscribe();
      }
      conversationSubscriptions.current.clear();
    };
  }, []);

  // =============================================
  // PARTICIPANT UPDATES SUBSCRIPTION
  // =============================================

  // Subscribe to conversation_participants changes to detect read status updates
  useEffect(() => {
    if (!enableRealtime || !user?.id) return;

    const channelName = `participants:${user.id}`;

    // Check if this subscription already exists globally
    if (globalSubscriptions.has(channelName)) {
      console.log('[useMessaging] Subscription already exists for:', channelName);
      return;
    }

    console.log('[useMessaging] Creating new subscription for:', channelName);
    globalSubscriptions.add(channelName);

    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'conversation_participants',
          filter: `user_id=eq.${user.id}`
        },
        (payload) => {
          console.log('[useMessaging] Participant updated:', payload);
          const { new: newRecord } = payload;

          if (newRecord && newRecord.conversation_id) {
            // Refresh unread count for this specific conversation
            refreshConversationUnreadCount(newRecord.conversation_id);
            // Also refresh total unread count
            updateUnreadCount();
          }
        }
      )
      .subscribe((status) => {
        if (status === 'CHANNEL_ERROR') {
          console.error('[useMessaging] Participant subscription error');
        }
      });

    return () => {
      console.log('[useMessaging] Cleaning up subscription for:', channelName);
      globalSubscriptions.delete(channelName);
      channel.unsubscribe();
    };
  }, [enableRealtime, user?.id]); // Simple dependency array - only essential values

  // =============================================
  // INITIAL LOAD
  // =============================================

  useEffect(() => {
    if (user?.id) {
      loadConversations(true);
      updateUnreadCount();
    }
  }, [user?.id]);

  return {
    // State
    conversations,
    loading,
    refreshing,
    hasMore,
    error,
    unreadCount,

    // Actions
    loadConversations,
    createConversation,
    refreshConversations,
    loadMoreConversations,
    updateUnreadCount,
    subscribeToConversationUpdates,
    unsubscribeFromConversation,
    refreshConversationUnreadCount
  };
};

// =============================================
// CONVERSATION-SPECIFIC HOOK
// =============================================

interface UseConversationOptions extends UseMessagingOptions {
  conversationId: string;
}

export const useConversation = (options: UseConversationOptions) => {
  const { user } = useAuth();
  const { conversationId, enableRealtime = true, enableTypingIndicators = true, autoMarkAsRead = true } = options;

  const [conversation, setConversation] = useState<ConversationWithDetails | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [typingUsers, setTypingUsers] = useState<TypingIndicator[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const messageSubscription = useRef<(() => void) | null>(null);
  const typingSubscription = useRef<(() => void) | null>(null);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // =============================================
  // MESSAGE MANAGEMENT
  // =============================================

  const loadMessages = useCallback(async (refresh = false) => {
    if (!conversationId) return;

    try {
      if (refresh) {
        setRefreshing(true);
        setError(null);
      } else {
        setLoading(true);
      }

      const query: MessagesQuery = {
        conversationId,
        limit: 50,
        order: 'desc'
      };

      const result = await messagingService.getMessages(query);

      if (result.success && result.data) {
        const newMessages = result.data.messages.reverse(); // Reverse for chronological order
        
        if (refresh) {
          setMessages(newMessages);
        } else {
          setMessages(prev => [...newMessages, ...prev]);
        }
        setHasMore(result.data.hasMore);
      } else {
        setError(result.error?.message || 'Failed to load messages');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load messages');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [conversationId]);

  const sendMessage = useCallback(async (content: string, attachments: any[] = []) => {
    if (!conversationId || (!content.trim() && attachments.length === 0)) return;

    // Create an optimistic message for instant UI feedback
    const tempId = `temp-${Date.now()}`;
    const optimisticAttachments: any[] = [];
    if (attachments && attachments.length > 0) {
      for (const att of attachments) {
        if (att.type === 'image' && att.preview) {
          optimisticAttachments.push({
            type: 'image',
            url: att.preview,
            fileName: att.asset?.fileName || 'image.jpg',
            size: att.asset?.fileSize || 0,
          });
        } else if (att.type === 'file') {
          optimisticAttachments.push({
            type: 'file',
            url: att.asset?.uri || '',
            fileName: att.asset?.fileName || att.asset?.name || 'file',
            size: att.asset?.fileSize || att.asset?.size || 0,
          });
        }
      }
    }

    const optimisticMessage: Message = {
      id: tempId,
      conversationId,
      senderId: user?.id || 'me',
      senderName: (user as any)?.full_name || (user as any)?.name,
      content,
      messageType: optimisticAttachments.length > 0 ?
        (optimisticAttachments[0].type === 'image' ? 'image' : 'file') : 'text',
      attachments: optimisticAttachments,
      createdAt: new Date().toISOString(),
    };
    setMessages(prev => [...prev, optimisticMessage]);

    try {
      let processedAttachments: any[] = [];

      // Upload attachments if any
      if (attachments.length > 0) {
        for (const attachment of attachments) {
          if (attachment.type === 'image' && attachment.asset) {
            const uploadResult = await imageUploadService.uploadImage(attachment.asset, {
              bucket: 'message-attachments',
              path: `${conversationId}/images`
            });

            if (uploadResult.success && uploadResult.data) {
              processedAttachments.push({
                type: 'image',
                url: uploadResult.data.publicUrl,
                fileName: uploadResult.data.fileName,
                size: uploadResult.data.size
              });
            }
          } else if (attachment.type === 'file' && attachment.asset) {
            const uploadResult = await imageUploadService.uploadImage(attachment.asset, {
              bucket: 'message-attachments',
              path: `${conversationId}/files`
            });

            if (uploadResult.success && uploadResult.data) {
              processedAttachments.push({
                type: 'file',
                url: uploadResult.data.publicUrl,
                fileName: uploadResult.data.fileName,
                size: uploadResult.data.size
              });
            }
          }
        }
      }

      const request: SendMessageRequest = {
        conversationId,
        content,
        messageType: processedAttachments.length > 0 ?
          (processedAttachments[0].type === 'image' ? 'image' : 'file') : 'text',
        attachments: processedAttachments
      };

      const result = await messagingService.sendMessage(request);

      if (result.success && result.data) {
        // Replace optimistic message with the saved message
        setMessages(prev => {
          const replaced = prev.map(m => m.id === tempId ? result.data! : m);
          const seen = new Set<string>();
          const deduped: Message[] = [];
          for (const m of replaced) {
            if (!seen.has(m.id)) {
              deduped.push(m);
              seen.add(m.id);
            }
          }
          return deduped;
        });
      } else {
        throw new Error(result.error?.message || 'Failed to send message');
      }
    } catch (error: any) {
      // Remove optimistic message on failure
      setMessages(prev => prev.filter(m => m.id !== tempId));
      Alert.alert('Error', error.message);
      throw error;
    }
  }, [conversationId, enableRealtime, user?.id]);

  const markAsRead = useCallback(async () => {
    if (!conversationId || !autoMarkAsRead) return;

    try {
      const success = await messagingService.markConversationAsRead(conversationId);
      if (success) {
        console.log('[useConversation] Conversation marked as read successfully');
        // The real-time subscription will handle updating the conversation list
      }
    } catch (error) {
      console.error('Failed to mark conversation as read:', error);
    }
  }, [conversationId, autoMarkAsRead]);

  // =============================================
  // TYPING INDICATORS
  // =============================================

  const startTyping = useCallback(() => {
    if (!enableTypingIndicators || isTyping) return;

    setIsTyping(true);
    messagingService.startTyping(conversationId);

    // Clear existing timeout
    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current as any);
    }

    // Auto-stop typing after 3 seconds
    typingTimeout.current = setTimeout(() => {
      stopTyping();
    }, 3000);
  }, [conversationId, enableTypingIndicators, isTyping]);

  const stopTyping = useCallback(() => {
    if (!enableTypingIndicators || !isTyping) return;

    setIsTyping(false);
    messagingService.stopTyping(conversationId);

    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current as any);
    }
  }, [conversationId, enableTypingIndicators, isTyping]);

  // =============================================
  // REAL-TIME SUBSCRIPTIONS
  // =============================================

  const setupMessageSubscription = useCallback(() => {
    if (!enableRealtime || messageSubscription.current) return;

    messageSubscription.current = messagingService.subscribeToMessages(
      conversationId,
      (data: MessageSubscriptionData) => {
        if (data.eventType === 'INSERT' && data.new) {
          setMessages(prev => [...prev, data.new!]);

          // If message is from another user, mark as delivered
          if (data.new.senderId !== user?.id) {
            messagingService.updateMessageStatus(data.new.id, 'delivered').catch(() => {});
          }

          // Auto-mark as read if message is from another user
          if (data.new.senderId !== user?.id && autoMarkAsRead) {
            markAsRead();
          }
        } else if (data.eventType === 'UPDATE' && data.new) {
          setMessages(prev => prev.map(msg => msg.id === data.new!.id ? data.new! : msg));
        } else if (data.eventType === 'DELETE' && data.old) {
          setMessages(prev => prev.filter(msg => msg.id !== data.old!.id));
        }
      }
    );
  }, [conversationId, enableRealtime, user?.id, autoMarkAsRead, markAsRead]);

  const setupTypingSubscription = useCallback(() => {
    if (!enableRealtime || !enableTypingIndicators || typingSubscription.current) return;

    typingSubscription.current = messagingService.subscribeToTyping(
      conversationId,
      (data: TypingSubscriptionData) => {
        if (data.eventType === 'INSERT' || data.eventType === 'UPDATE') {
          if (data.new && data.new.userId !== user?.id && data.new.isTyping) {
            setTypingUsers(prev => {
              const exists = prev.find(t => t.userId === data.new!.userId);
              if (exists) {
                return prev.map(t => t.userId === data.new!.userId ? data.new! : t);
              }
              return [...prev, data.new!];
            });
          }
        } else if (data.eventType === 'DELETE' && data.old) {
          setTypingUsers(prev => prev.filter(t => t.userId !== data.old!.userId));
        }
      }
    );
  }, [conversationId, enableRealtime, enableTypingIndicators, user?.id]);

  // Manual mark as read function that can be called explicitly
  const forceMarkAsRead = useCallback(async () => {
    if (!conversationId) return false;

    try {
      const success = await messagingService.markConversationAsRead(conversationId);
      if (success) {
        console.log('[useConversation] Conversation force marked as read');
      }
      return success;
    } catch (error) {
      console.error('Failed to force mark conversation as read:', error);
      return false;
    }
  }, [conversationId]);

  // =============================================
  // EFFECTS
  // =============================================

  useEffect(() => {
    if (conversationId) {
      loadMessages(true);
      markAsRead();
      setupMessageSubscription();
      setupTypingSubscription();
    }

    return () => {
      if (messageSubscription.current) {
        messageSubscription.current();
        messageSubscription.current = null;
      }
      if (typingSubscription.current) {
        typingSubscription.current();
        typingSubscription.current = null;
      }
      if (typingTimeout.current) {
        clearTimeout(typingTimeout.current as any);
      }
    };
  }, [conversationId]);

  // Load conversation details
  useEffect(() => {
    const loadConversationDetails = async () => {
      if (!conversationId) return;

      try {
        const result = await messagingService.getConversationDetails(conversationId);
        if (result.success && result.data) {
          setConversation(result.data);
        }
      } catch (error) {
        console.error('Failed to load conversation details:', error);
      }
    };

    loadConversationDetails();
  }, [conversationId]);

  return {
    // State
    conversation,
    messages,
    loading,
    refreshing,
    hasMore,
    error,
    typingUsers,
    isTyping,

    // Actions
    loadMessages,
    sendMessage,
    markAsRead,
    forceMarkAsRead,
    startTyping,
    stopTyping,
    refreshMessages: () => loadMessages(true),
    loadMoreMessages: () => loadMessages(false)
  };
};
