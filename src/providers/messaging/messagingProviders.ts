import { createFutureProvider, createComputedProvider, createStreamProvider, createStateProvider } from '../core';
import { authStateProvider, userRoleProvider } from '../auth/authProviders';
import { supabase } from '@/src/services/supabase';
import { messagingService } from '@/src/services/messagingService';
import type { Conversation, Message } from '@/src/types/messaging';

// Core conversations provider
export const conversationsProvider = createFutureProvider(
  'messaging.conversations',
  async () => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      return [];
    }

    const result = await messagingService.getConversations(authState.user.id);
    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to fetch conversations');
    }

    return result.data || [];
  },
  {
    staleTime: 30 * 1000, // 30 seconds
    cacheTime: 5 * 60 * 1000, // 5 minutes
  }
);

// Real-time conversation updates
export const conversationUpdatesProvider = createStreamProvider(
  'messaging.conversationUpdates',
  () => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      return {
        async *[Symbol.asyncIterator]() {
          // Empty iterator for unauthenticated users
        }
      };
    }

    const channel = supabase
      .channel(`conversations_${authState.user.id}`)
      .on('postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'conversations',
        },
        (payload) => {
          conversationsProvider.invalidate();
          return payload.new;
        }
      )
      .on('postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'messages',
        },
        (payload) => {
          conversationsProvider.invalidate();
          if (payload.new) {
            const conversationId = (payload.new as any).conversation_id;
            const messagesProvider = getMessagesProvider(conversationId);
            messagesProvider.invalidate();
          }
          return payload.new;
        }
      )
      .subscribe();

    return {
      async *[Symbol.asyncIterator]() {
        yield channel;
      }
    };
  }
);

// Active conversations (with recent activity)
export const activeConversationsProvider = createComputedProvider(
  'messaging.activeConversations',
  [conversationsProvider],
  (conversations) => {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    return conversations.filter((conversation: Conversation) =>
      new Date(conversation.updated_at) > sevenDaysAgo
    );
  }
);

// Unread conversations count
export const unreadConversationsCountProvider = createComputedProvider(
  'messaging.unreadCount',
  [conversationsProvider, authStateProvider],
  (conversations, authState) => {
    if (!authState.user?.id) return 0;

    return conversations.filter((conversation: Conversation) =>
      conversation.unread_count > 0
    ).length;
  }
);

// Messages for specific conversation (dynamic provider factory)
const messageProviders = new Map<string, any>();

export const getMessagesProvider = (conversationId: string) => {
  if (!messageProviders.has(conversationId)) {
    const provider = createFutureProvider(
      `messaging.messages.${conversationId}`,
      async () => {
        const result = await messagingService.getMessages(conversationId);
        if (!result.success) {
          throw new Error(result.error?.message || 'Failed to fetch messages');
        }
        return result.data || [];
      },
      {
        staleTime: 10 * 1000, // 10 seconds
        cacheTime: 2 * 60 * 1000, // 2 minutes
      }
    );
    messageProviders.set(conversationId, provider);
  }
  return messageProviders.get(conversationId);
};

// Real-time messages for specific conversation
export const getMessageUpdatesProvider = (conversationId: string) =>
  createStreamProvider(
    `messaging.messageUpdates.${conversationId}`,
    () => {
      const channel = supabase
        .channel(`messages_${conversationId}`)
        .on('postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'messages',
            filter: `conversation_id=eq.${conversationId}`
          },
          (payload) => {
            const messagesProvider = getMessagesProvider(conversationId);
            messagesProvider.invalidate();
            return payload.new;
          }
        )
        .subscribe();

      return {
        async *[Symbol.asyncIterator]() {
          yield channel;
        }
      };
    }
  );

// Typing indicators for conversation
export const getTypingIndicatorProvider = (conversationId: string) =>
  createStateProvider(`messaging.typing.${conversationId}`, {
    typingUsers: [] as string[],
    isTyping: false,
  });

// Messaging actions provider
export const messagingActionsProvider = createStateProvider('messaging.actions', {
  sendMessage: async (conversationId: string, content: string, attachments?: any[]) => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    const result = await messagingService.sendMessage(
      conversationId,
      authState.user.id,
      content,
      attachments
    );

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to send message');
    }

    // Invalidate relevant providers
    conversationsProvider.invalidate();
    const messagesProvider = getMessagesProvider(conversationId);
    messagesProvider.invalidate();

    return result.data;
  },

  createConversation: async (participantIds: string[], title?: string) => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    const result = await messagingService.createConversation(
      [authState.user.id, ...participantIds],
      title
    );

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to create conversation');
    }

    conversationsProvider.invalidate();
    return result.data;
  },

  markAsRead: async (conversationId: string) => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    const result = await messagingService.markConversationAsRead(
      conversationId,
      authState.user.id
    );

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to mark as read');
    }

    conversationsProvider.invalidate();
    return result.data;
  },

  deleteMessage: async (messageId: string) => {
    const result = await messagingService.deleteMessage(messageId);

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to delete message');
    }

    // Invalidate conversations and relevant message providers
    conversationsProvider.invalidate();
    return result.data;
  },

  updateTypingStatus: async (conversationId: string, isTyping: boolean) => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      return;
    }

    // Update typing indicator state
    const typingProvider = getTypingIndicatorProvider(conversationId);
    const currentState = typingProvider.getValue();

    if (isTyping) {
      if (!currentState.typingUsers.includes(authState.user.id)) {
        typingProvider.set({
          typingUsers: [...currentState.typingUsers, authState.user.id],
          isTyping: true,
        });
      }
    } else {
      typingProvider.set({
        typingUsers: currentState.typingUsers.filter(id => id !== authState.user.id),
        isTyping: currentState.typingUsers.length > 1,
      });
    }

    // Send typing status to other participants
    const channel = supabase.channel(`typing_${conversationId}`)
      .send({
        type: 'broadcast',
        event: 'typing',
        payload: {
          user_id: authState.user.id,
          is_typing: isTyping,
        },
      });

    return { success: true };
  },

  leaveConversation: async (conversationId: string) => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('conversation_participants')
      .delete()
      .eq('conversation_id', conversationId)
      .eq('user_id', authState.user.id);

    if (error) throw error;

    conversationsProvider.invalidate();
    return { success: true };
  },

  addParticipant: async (conversationId: string, userId: string) => {
    const { error } = await supabase
      .from('conversation_participants')
      .insert({
        conversation_id: conversationId,
        user_id: userId,
        joined_at: new Date().toISOString(),
      });

    if (error) throw error;

    conversationsProvider.invalidate();
    return { success: true };
  },
});

// Role-based conversation filtering
export const roleBasedConversationsProvider = createComputedProvider(
  'messaging.roleBased',
  [conversationsProvider, userRoleProvider, authStateProvider],
  (conversations, userRole, authState) => {
    if (!authState.user?.id) {
      return [];
    }

    // Filter conversations based on role context
    return conversations.filter((conversation: Conversation) => {
      // For now, show all conversations
      // In the future, you might filter based on:
      // - Business conversations for providers
      // - Customer support conversations
      // - Booking-related conversations
      return true;
    });
  }
);

// Recent conversations (last 24 hours)
export const recentConversationsProvider = createComputedProvider(
  'messaging.recent',
  [conversationsProvider],
  (conversations) => {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return conversations.filter((conversation: Conversation) =>
      new Date(conversation.updated_at) > twentyFourHoursAgo
    );
  }
);