import { supabase } from '@/src/services/supabase';
import { RealtimeChannel, RealtimePostgresChangesPayload } from '@supabase/supabase-js';
import {
  Message,
  Conversation,
  ConversationWithDetails,
  ConversationParticipant,
  TypingIndicator,
  MessageResult,
  ConversationResult,
  MessagesResult,
  ConversationsResult,
  CreateConversationRequest,
  SendMessageRequest,
  UpdateMessageRequest,
  MessagesQuery,
  ConversationsQuery,
  SearchMessagesQuery,
  MessagingServiceOptions,
  SystemMessageData,
  MessageSubscriptionData,
  TypingSubscriptionData,
  ConversationSubscriptionData,
  MessageNotificationData
} from '@/src/types/messaging';
// Removed circular import - will use lazy loading
import { imageUploadService } from '@/src/services/imageUploadService';

export class MessagingService {
  private static instance: MessagingService;
  private channels: Map<string, RealtimeChannel> = new Map();
  private options: MessagingServiceOptions;
  private typingTimeouts: Map<string, ReturnType<typeof setTimeout>> = new Map();

  private constructor(options: MessagingServiceOptions = {}) {
    this.options = {
      enableRealtime: true,
      enableTypingIndicators: true,
      enableMessageStatus: true,
      enableNotifications: true,
      typingTimeout: 3,
      messagePageSize: 50,
      conversationPageSize: 20,
      ...options
    };
  }

  static getInstance(options?: MessagingServiceOptions): MessagingService {
    if (!MessagingService.instance) {
      MessagingService.instance = new MessagingService(options);
    }
    return MessagingService.instance;
  }

  // =============================================
  // CONVERSATION MANAGEMENT
  // =============================================

  /**
   * Create a new conversation
   */
  async createConversation(request: CreateConversationRequest): Promise<ConversationResult> {
    try {
      // Create conversation
      const { data: conversation, error: convError } = await supabase
        .from('conversations')
        .insert([{
          type: request.type,
          title: request.title,
          description: request.description,
          created_by: (await supabase.auth.getUser()).data.user?.id,
          related_listing_id: request.relatedListingId,
          related_booking_id: request.relatedBookingId,
          conversation_context: request.conversationContext || {}
        }])
        .select()
        .single();
        console.log('conversation');
        console.log(conversation);
      if (convError) {
        return {
          success: false,
          error: { message: convError.message, code: convError.code }
        };
      }

      // Add participants
      const participantData = request.participantIds.map((userId, index) => ({
        conversation_id: conversation.id,
        user_id: userId,
        role: index === 0 ? 'owner' : 'member'
      }));
      console.log('participantData');
      console.log(participantData);
      const { error: participantError } = await supabase
        .from('conversation_participants')
        .insert(participantData);

      if (participantError) {
        // Rollback conversation creation
        await supabase.from('conversations').delete().eq('id', conversation.id);
        return {
          success: false,
          error: { message: participantError.message, code: participantError.code }
        };
      }

      // Get conversation with details
      const conversationWithDetails = await this.getConversationDetails(conversation.id);
      
      // Send system message about conversation creation
      if (request.type === 'group') {
        await this.sendSystemMessage(conversation.id, {
          type: 'conversation_created',
          userId: conversation.created_by,
          metadata: { participantCount: request.participantIds.length }
        });
      }

      // Send notifications to participants (except creator)
      if (this.options.enableNotifications) {
        const creatorId = (await supabase.auth.getUser()).data.user?.id;
        const otherParticipants = request.participantIds.filter(id => id !== creatorId);
        
        for (const participantId of otherParticipants) {
          const { notificationService } = await import('@/src/services/notificationService');
          await notificationService.sendMarketplaceNotification(
            'new_message',
            participantId,
            {
              conversationId: conversation.id,
              conversationTitle: request.title || 'New Conversation',
              createdByName: 'Someone' // You can get actual name from user data
            }
          );
        }
      }
      console.log(conversationWithDetails);
      return {
        success: true,
        data: conversationWithDetails.data
      };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to create conversation' }
      };
    }
  }

  /**
   * Get conversation details with participants
   */
  async getConversationDetails(conversationId: string): Promise<ConversationResult> {
    try {
      const { data, error } = await supabase
        .from('conversations')
        .select('*')
        .eq('id', conversationId)
        .single();

        console.log('data +' + conversationId);
        console.log(data);

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.code }
        };
      }

      // Get participants
      const { data: participants, error: participantError } = await supabase
        .from('conversation_participants')
        .select(`
          *,
          users:user_id (full_name, avatar_url)
        `)
        .eq('conversation_id', conversationId);

      if (participantError) {
        return {
          success: false,
          error: { message: participantError.message, code: participantError.code }
        };
      }

      // Get last message with sender details
      const { data: lastMessage } = await supabase
        .from('messages')
        .select(`
          *,
          users:sender_id (
            full_name,
            avatar_url
          ),
          reply_messages:reply_to_id (
            content,
            users:sender_id (
              full_name
            )
          )
        `)
        .eq('conversation_id', conversationId)
        .is('deleted_at', null)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      // Calculate unread count
      const userId = (await supabase.auth.getUser()).data.user?.id;
      const userParticipant = participants.find(p => p.user_id === userId);
      const { data: unreadMessages } = await supabase
        .from('messages')
        .select('id', { count: 'exact' })
        .eq('conversation_id', conversationId)
        .neq('sender_id', userId)
        .gt('created_at', userParticipant?.last_read_at || new Date(0).toISOString())
        .is('deleted_at', null);

      const conversationWithDetails: ConversationWithDetails = {
        ...this.mapConversation(data),
        participants: participants.map(this.mapParticipant),
        unreadCount: unreadMessages?.length || 0,
        lastMessage: lastMessage ? this.mapMessage(lastMessage) : undefined,
        otherParticipant: data.type === 'direct' 
          ? this.mapParticipant(participants.find(p => p.user_id !== userId)!)
          : undefined
      };

      return {
        success: true,
        data: conversationWithDetails
      };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to get conversation details' }
      };
    }
  }

  /**
   * Get user's conversations
   */
  async getConversations(query: ConversationsQuery): Promise<ConversationsResult> {
    console.log('ðŸ—ƒï¸ MessagingService: getConversations called with query:', query);
    
    try {
      // Get conversations where user is a participant
      console.log('ðŸ—ƒï¸ MessagingService: Building database query...');
      let dbQuery = supabase
        .from('conversation_participants')
        .select(`
          conversations!inner (*)
        `)
        .eq('user_id', query.userId)
        .eq('conversations.is_archived', false)
        .limit(query.limit || this.options.conversationPageSize!);

      if (!query.includeArchived) {
        console.log('ðŸ—ƒï¸ MessagingService: Adding is_archived filter...');
        dbQuery = dbQuery.eq('is_archived', false);
      }

      console.log('ðŸ—ƒï¸ MessagingService: Executing database query for conversation participants...');
      const { data: participantData, error } = await dbQuery;
      
      console.log('ðŸ—ƒï¸ MessagingService: Database query result:', {
        participantDataCount: participantData?.length || 0,
        error: error?.message || 'No error'
      });

      if (error) {
        console.error('ðŸ—ƒï¸ MessagingService: Database error:', error);
        return {
          success: false,
          error: { message: error.message, code: error.code }
        };
      }

      // Extract conversation data from participant results
      console.log('ðŸ—ƒï¸ MessagingService: Extracting conversation data from participants...');
      let data = participantData.map((p: any) => p.conversations as any).flat();
      console.log('ðŸ—ƒï¸ MessagingService: Extracted', data.length, 'conversations');

      // Apply ordering and cursor filtering on extracted data
      data = data.sort((a, b) => new Date(b.last_message_at).getTime() - new Date(a.last_message_at).getTime());
      
      if (query.cursor) {
        console.log('ðŸ—ƒï¸ MessagingService: Applying cursor filter:', query.cursor);
        data = data.filter(conv => new Date(conv.last_message_at) < new Date(query.cursor!));
      }

      console.log('ðŸ—ƒï¸ MessagingService: Processing each conversation...');
      const conversations = await Promise.all(
        data.map(async (conv, index) => {
          console.log(`ðŸ—ƒï¸ MessagingService: Processing conversation ${index + 1}/${data.length}:`, conv.id);
          
          // Get participants for this conversation
          console.log(`ðŸ—ƒï¸ MessagingService: Fetching participants for conversation ${conv.id}...`);
          const { data: participants } = await supabase
            .from('conversation_participants')
            .select(`
              *,
              users:user_id (
                full_name,
                avatar_url
              )
            `)
            .eq('conversation_id', conv.id);
            
          console.log(`ðŸ—ƒï¸ MessagingService: Found ${participants?.length || 0} participants for conversation ${conv.id}`);

          // Get user's participant record
          const userParticipant = participants?.find(p => p.user_id === query.userId);
          console.log(`ðŸ—ƒï¸ MessagingService: User participant record for ${conv.id}:`, userParticipant ? 'Found' : 'Not found');
          
          // Calculate unread count for each conversation
          console.log(`ðŸ—ƒï¸ MessagingService: Calculating unread count for conversation ${conv.id}...`);
          const { data: unreadMessages } = await supabase
            .from('messages')
            .select('id', { count: 'exact' })
            .eq('conversation_id', conv.id)
            .neq('sender_id', query.userId)
            .gt('created_at', userParticipant?.last_read_at || new Date(0).toISOString())
            .is('deleted_at', null);
            
          console.log(`ðŸ—ƒï¸ MessagingService: Unread count for ${conv.id}:`, unreadMessages?.length || 0);

          // Find other participant for direct messages
          const otherParticipant = conv.type === 'direct' 
            ? participants?.find(p => p.user_id !== query.userId)
            : undefined;
            
          console.log(`ðŸ—ƒï¸ MessagingService: Other participant for ${conv.id}:`, otherParticipant ? 'Found' : 'None');

          // Fetch last message for preview (fallback when conversations.last_message_id is not maintained)
          const { data: lastMsgRow } = await supabase
            .from('messages')
            .select(`
              *,
              users:sender_id (
                full_name,
                avatar_url
              ),
              reply_messages:reply_to_id (
                content,
                users:sender_id ( full_name )
              )
            `)
            .eq('conversation_id', conv.id)
            .is('deleted_at', null)
            .order('created_at', { ascending: false })
            .limit(1)
            .maybeSingle();
          if (lastMsgRow) {
            console.log('[MessagingService] getConversations lastMessage fetched', { conversationId: conv.id, messageId: lastMsgRow.id });
          }

          const mappedConversation = {
            ...this.mapConversation(conv),
            participants: participants?.map(this.mapParticipant) || [],
            unreadCount: unreadMessages?.length || 0,
            otherParticipant: otherParticipant ? this.mapParticipant(otherParticipant) : undefined,
            lastMessage: lastMsgRow ? this.mapMessage(lastMsgRow) : undefined,
          };
          
          console.log(`ðŸ—ƒï¸ MessagingService: Completed processing conversation ${conv.id} âœ…`);
          return mappedConversation;
        })
      );

      return {
        success: true,
        data: {
          conversations,
          hasMore: data.length === (query.limit || this.options.conversationPageSize!),
          nextCursor: data.length > 0 ? data[data.length - 1].last_message_at : undefined
        }
      };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to get conversations' }
      };
    }
  }

  // =============================================
  // MESSAGE MANAGEMENT
  // =============================================

  /**
   * Send a message
   */
  async sendMessage(request: SendMessageRequest): Promise<MessageResult> {
    try {
      // Stop typing indicator
      if (this.options.enableTypingIndicators) {
        await this.stopTyping(request.conversationId);
      }

      const { data: message, error } = await supabase
        .from('messages')
        .insert([{
          conversation_id: request.conversationId,
          sender_id: (await supabase.auth.getUser()).data.user?.id,
          content: request.content,
          message_type: request.messageType || 'text',
          attachments: request.attachments || [],
          reply_to_id: request.replyToId
        }])
        .select(`
          *,
          users:sender_id (full_name, avatar_url),
          reply_messages:reply_to_id (
            content,
            users:sender_id (full_name)
          )
        `)
        .single();

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.code }
        };
      }

      const mappedMessage = this.mapMessage(message);
      console.log('[MessagingService] sendMessage: inserted', {
        conversationId: request.conversationId,
        messageId: mappedMessage.id,
        type: mappedMessage.messageType,
      });

      // Best-effort: keep conversation last_message fields updated when DB trigger is absent
      try {
        console.log('[MessagingService] sendMessage: updating conversation last_message fallback');
        await supabase
          .from('conversations')
          .update({
            last_message_id: mappedMessage.id,
            last_message_at: mappedMessage.createdAt,
            updated_at: new Date().toISOString(),
          })
          .eq('id', request.conversationId);
        console.log('[MessagingService] sendMessage: last_message updated');
      } catch (e) {
        console.warn('[MessagingService] sendMessage: last_message update fallback failed', e);
      }

      // Send push notifications to other participants
      if (this.options.enableNotifications) {
        await this.sendMessageNotifications(mappedMessage);
      }

      return {
        success: true,
        data: mappedMessage
      };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to send message' }
      };
    }
  }

  /**
   * Convenience: Start a direct conversation with a provider, optionally sending an initial message.
   * Looks up an existing conversation (same participants and related listing) before creating.
   */
  async startConversationWithProvider(options: {
    providerId: string;
    clientId?: string; // defaults to current user
    listingId?: string;
    listingTitle?: string;
    providerName?: string;
    initialMessage?: string;
  }): Promise<ConversationResult> {
    try {
      console.log('[MessagingService] startConversationWithProvider begin', {
        providerId: options.providerId,
        listingId: options.listingId,
      });
      const currentUserId = (await supabase.auth.getUser()).data.user?.id;
      const clientId = options.clientId || currentUserId;
      if (!clientId) {
        return { success: false, error: { message: 'User not authenticated' } };
      }

      // 1) Try find existing conversation with the provider for this listing (if provided)
      const { data: convCandidates } = await supabase
        .from('conversation_participants')
        .select(`
          conversation_id,
          conversations!inner (
            id,
            related_listing_id,
            type
          )
        `)
        .eq('user_id', clientId);

      if (convCandidates) {
        for (const c of convCandidates) {
          const { data: other } = await supabase
            .from('conversation_participants')
            .select('user_id')
            .eq('conversation_id', c.conversation_id)
            .eq('user_id', options.providerId)
            .maybeSingle();

          if (other && c.conversations[0]?.related_listing_id === options.listingId) {
            console.log('[MessagingService] startConversationWithProvider reusing existing', { conversationId: c.conversations[0].id });
            // Return existing conversation details
            return this.getConversationDetails(c.conversations[0].id);
          }
        }
      }

      // 2) Create new conversation
      const title = options.listingTitle
        ? `${options.listingTitle} - Service Inquiry`
        : options.providerName
          ? `Chat with ${options.providerName}`
          : 'Conversation';

      const createReq: CreateConversationRequest = {
        type: 'direct',
        title,
        participantIds: [clientId, options.providerId],
        relatedListingId: options.listingId,
        conversationContext: options.listingId ? {
          listingId: options.listingId,
          listingTitle: options.listingTitle,
          serviceType: 'General Service',
          inquiryDetails: options.initialMessage,
        } : undefined,
      } as any;

      console.log('[MessagingService] startConversationWithProvider creating conversation');
      const created = await this.createConversation(createReq);
      if (!created.success || !created.data) return created;

      // 3) Optional initial message
      if (options.initialMessage) {
        console.log('[MessagingService] startConversationWithProvider sending initial message');
        await this.sendMessage({
          conversationId: created.data.id,
          content: options.initialMessage,
          messageType: 'text',
        });
      }

      // 4) Return fresh details
      console.log('[MessagingService] startConversationWithProvider done', { conversationId: created.data.id });
      return this.getConversationDetails(created.data.id);
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Failed to start conversation' } };
    }
  }

  /**
   * Update message status for current user
   * Associates per-recipient status like 'delivered' or 'read' to a message
   */
  async updateMessageStatus(
    messageId: string,
    status: 'sent' | 'delivered' | 'read'
  ): Promise<boolean> {
    try {
      const { data: auth } = await supabase.auth.getUser();
      const userId = auth?.user?.id;
      if (!userId) return false;

      const { error } = await supabase
        .from('message_status')
        .upsert(
          [{ message_id: messageId, user_id: userId, status, timestamp: new Date().toISOString() }],
          { onConflict: 'message_id,user_id' }
        );

      if (error) {
        console.error('Failed to update message status:', error);
        return false;
      }
      return true;
    } catch (err) {
      console.error('Exception updating message status:', err);
      return false;
    }
  }

  /**
   * Send system message
   */
  async sendSystemMessage(conversationId: string, systemData: SystemMessageData): Promise<MessageResult> {
    try {
      const { data: message, error } = await supabase
        .from('messages')
        .insert([{
          conversation_id: conversationId,
          sender_id: systemData.userId || (await supabase.auth.getUser()).data.user?.id,
          content: this.generateSystemMessageContent(systemData),
          message_type: 'system',
          system_data: systemData
        }])
        .select(`
          *,
          users:sender_id (full_name, avatar_url)
        `)
        .single();

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.code }
        };
      }

      return {
        success: true,
        data: this.mapMessage(message)
      };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to send system message' }
      };
    }
  }

  /**
   * Get messages for a conversation
   */
  async getMessages(query: MessagesQuery): Promise<MessagesResult> {
    try {
      let dbQuery = supabase
        .from('messages')
        .select(`
          *,
          users:sender_id (
            full_name,
            avatar_url
          ),
          reply_messages:reply_to_id (
            content,
            users:sender_id (
              full_name
            )
          )
        `)
        .eq('conversation_id', query.conversationId)
        .is('deleted_at', null)
        .order('created_at', { ascending: query.order === 'asc' })
        .limit(query.limit || this.options.messagePageSize!);

      if (query.cursor) {
        if (query.order === 'asc') {
          dbQuery = dbQuery.gt('created_at', query.cursor);
        } else {
          dbQuery = dbQuery.lt('created_at', query.cursor);
        }
      }

      const { data, error } = await dbQuery;

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.code }
        };
      }

      const messages = data.map(this.mapMessage);

      return {
        success: true,
        data: {
          messages,
          hasMore: data.length === (query.limit || this.options.messagePageSize!),
          nextCursor: data.length > 0 ? data[data.length - 1].created_at : undefined
        }
      };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to get messages' }
      };
    }
  }

  /**
   * Update a message
   */
  async updateMessage(request: UpdateMessageRequest): Promise<MessageResult> {
    try {
      const { data: message, error } = await supabase
        .from('messages')
        .update({
          content: request.content,
          edited_at: new Date().toISOString()
        })
        .eq('id', request.messageId)
        .select(`
          *,
          users:sender_id (full_name, avatar_url),
          reply_messages:reply_to_id (
            content,
            users:sender_id (full_name)
          )
        `)
        .single();

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.code }
        };
      }

      return {
        success: true,
        data: this.mapMessage(message)
      };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to update message' }
      };
    }
  }

  /**
   * Delete a message
   */
  async deleteMessage(messageId: string): Promise<MessageResult> {
    try {
      const { data: message, error } = await supabase
        .from('messages')
        .update({ deleted_at: new Date().toISOString() })
        .eq('id', messageId)
        .select()
        .single();

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.code }
        };
      }

      return { success: true };

    } catch (error: any) {
      return {
        success: false,
        error: { message: error.message || 'Failed to delete message' }
      };
    }
  }

  // =============================================
  // TYPING INDICATORS
  // =============================================

  /**
   * Start typing indicator
   */
  async startTyping(conversationId: string): Promise<boolean> {
    if (!this.options.enableTypingIndicators) return true;

    try {
      const userId = (await supabase.auth.getUser()).data.user?.id;
      if (!userId) return false;

      await supabase
        .from('typing_indicators')
        .upsert([{
          conversation_id: conversationId,
          user_id: userId,
          is_typing: true,
          updated_at: new Date().toISOString()
        }], { 
          onConflict: 'conversation_id,user_id' 
        });

      // Auto-stop typing after timeout
      const timeoutKey = `${conversationId}-${userId}`;
      if (this.typingTimeouts.has(timeoutKey)) {
        clearTimeout(this.typingTimeouts.get(timeoutKey)!);
      }

      const timeout = setTimeout(() => {
        this.stopTyping(conversationId);
        this.typingTimeouts.delete(timeoutKey);
      }, this.options.typingTimeout! * 1000);

      this.typingTimeouts.set(timeoutKey, timeout);

      return true;
    } catch (error) {
      console.error('Failed to start typing:', error);
      return false;
    }
  }

  /**
   * Stop typing indicator
   */
  async stopTyping(conversationId: string): Promise<boolean> {
    if (!this.options.enableTypingIndicators) return true;

    try {
      const userId = (await supabase.auth.getUser()).data.user?.id;
      if (!userId) return false;

      await supabase
        .from('typing_indicators')
        .delete()
        .eq('conversation_id', conversationId)
        .eq('user_id', userId);

      // Clear timeout
      const timeoutKey = `${conversationId}-${userId}`;
      if (this.typingTimeouts.has(timeoutKey)) {
        clearTimeout(this.typingTimeouts.get(timeoutKey)!);
        this.typingTimeouts.delete(timeoutKey);
      }

      return true;
    } catch (error) {
      console.error('Failed to stop typing:', error);
      return false;
    }
  }

  // =============================================
  // MESSAGE STATUS
  // =============================================

  /**
   * Mark conversation as read
   */
  async markConversationAsRead(conversationId: string): Promise<boolean> {
    try {
      const userId = (await supabase.auth.getUser()).data.user?.id;
      if (!userId) return false;

      const { error } = await supabase.rpc('mark_conversation_as_read', {
        conv_id: conversationId,
        user_uuid: userId
      });
      if (!error) return true;
      
      // Fallback to direct update when RPC is unavailable
      console.log('[MessagingService] markConversationAsRead fallback update', { conversationId });
      const { error: updErr } = await supabase
        .from('conversation_participants')
        .update({ last_read_at: new Date().toISOString() })
        .eq('conversation_id', conversationId)
        .eq('user_id', userId);
      const ok = !updErr;
      console.log('[MessagingService] markConversationAsRead fallback result', { ok });
      return ok;
    } catch (error) {
      console.error('Failed to mark conversation as read:', error);
      return false;
    }
  }

  /**
   * Get unread message count
   */
  async getUnreadCount(userId?: string): Promise<number> {
    try {
      const targetUserId = userId || (await supabase.auth.getUser()).data.user?.id;
      if (!targetUserId) return 0;

      const { data, error } = await supabase.rpc('get_unread_message_count', {
        user_uuid: targetUserId
      });
      if (!error && typeof data === 'number') return data;

      // Fallback: compute per conversation (less efficient but reliable)
      console.log('[MessagingService] getUnreadCount fallback begin');
      const { data: participantRows } = await supabase
        .from('conversation_participants')
        .select('conversation_id, last_read_at')
        .eq('user_id', targetUserId);
      if (!participantRows || participantRows.length === 0) return 0;

      let total = 0;
      for (const row of participantRows) {
        const { data: rows } = await supabase
          .from('messages')
          .select('id')
          .eq('conversation_id', row.conversation_id)
          .neq('sender_id', targetUserId)
          .gt('created_at', row.last_read_at || new Date(0).toISOString())
          .is('deleted_at', null);
        const inc = (rows as any)?.length || 0;
        total += inc;
      }
      console.log('[MessagingService] getUnreadCount fallback result', { total });
      return total;
    } catch (error) {
      console.error('Failed to get unread count:', error);
      return 0;
    }
  }

  // =============================================
  // REAL-TIME SUBSCRIPTIONS
  // =============================================

  /**
   * Subscribe to conversation messages
   */
  subscribeToMessages(
    conversationId: string, 
    callback: (data: MessageSubscriptionData) => void
  ): () => void {
    if (!this.options.enableRealtime) {
      return () => {};
    }

    const channelName = `messages:${conversationId}`;
    
    if (this.channels.has(channelName)) {
      this.channels.get(channelName)?.unsubscribe();
    }

    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`
        },
        (payload: RealtimePostgresChangesPayload<any>) => {
          callback({
            eventType: payload.eventType as any,
            new: payload.new ? this.mapMessage(payload.new) : undefined,
            old: payload.old ? this.mapMessage(payload.old) : undefined
          });
        }
      )
      .subscribe();

    this.channels.set(channelName, channel);

    return () => {
      channel.unsubscribe();
      this.channels.delete(channelName);
    };
  }

  /**
   * Subscribe to typing indicators
   */
  subscribeToTyping(
    conversationId: string,
    callback: (data: TypingSubscriptionData) => void
  ): () => void {
    if (!this.options.enableRealtime || !this.options.enableTypingIndicators) {
      return () => {};
    }

    const channelName = `typing:${conversationId}`;
    
    if (this.channels.has(channelName)) {
      this.channels.get(channelName)?.unsubscribe();
    }

    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'typing_indicators',
          filter: `conversation_id=eq.${conversationId}`
        },
        (payload: RealtimePostgresChangesPayload<any>) => {
          callback({
            eventType: payload.eventType as any,
            new: payload.new ? this.mapTypingIndicator(payload.new) : undefined,
            old: payload.old ? this.mapTypingIndicator(payload.old) : undefined
          });
        }
      )
      .subscribe();

    this.channels.set(channelName, channel);

    return () => {
      channel.unsubscribe();
      this.channels.delete(channelName);
    };
  }

  /**
   * Subscribe to user's conversations
   */
  subscribeToConversations(
    userId: string,
    callback: (data: ConversationSubscriptionData) => void
  ): () => void {
    if (!this.options.enableRealtime) {
      return () => {};
    }

    const channelName = `conversations:${userId}`;
    
    if (this.channels.has(channelName)) {
      this.channels.get(channelName)?.unsubscribe();
    }

    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'conversations'
        },
        (payload: RealtimePostgresChangesPayload<any>) => {
          // Filter for conversations the user participates in
          // This would need additional filtering logic
          callback({
            eventType: payload.eventType as any,
            new: payload.new ? this.mapConversation(payload.new) : undefined,
            old: payload.old ? this.mapConversation(payload.old) : undefined
          });
        }
      )
      .subscribe();

    this.channels.set(channelName, channel);

    return () => {
      channel.unsubscribe();
      this.channels.delete(channelName);
    };
  }

  // =============================================
  // HELPER METHODS
  // =============================================

  private async sendMessageNotifications(message: Message): Promise<void> {
    try {
      // Get conversation participants (except sender)
      const { data: participants } = await supabase
        .from('conversation_participants')
        .select('user_id, users:user_id (full_name)')
        .eq('conversation_id', message.conversationId)
        .neq('user_id', message.senderId);

      if (!participants) return;

      // Send notifications to each participant
      for (const participant of participants) {
        if (!participant.user_id) continue;

        const notificationData: MessageNotificationData = {
          conversationId: message.conversationId,
          messageId: message.id,
          senderName: message.senderName || 'Someone',
          messagePreview: this.getMessagePreviewLabel(message),
          messageType: message.messageType
        };

        const { notificationService } = await import('@/src/services/notificationService');
        await notificationService.sendMarketplaceNotification(
          'new_message',
          participant.user_id,
          notificationData
        );
      }
    } catch (error) {
      console.error('Failed to send message notifications:', error);
    }
  }

  // Provide a clean label for message previews (avoids platform-specific glyph issues)
  private getMessagePreviewLabel(message: Message): string {
    switch (message.messageType) {
      case 'text':
        return message.content.length > 50 ? message.content.slice(0, 50) + '...' : message.content;
      case 'image':
        return 'Image';
      case 'file':
        return 'File';
      case 'audio':
        return 'Voice message';
      case 'video':
        return 'Video';
      case 'location':
        return 'Location';
      case 'system':
        return message.content;
      default:
        return 'New message';
    }
  }

  private getMessagePreview(message: Message): string {
    switch (message.messageType) {
      case 'text':
        return message.content.length > 50 
          ? message.content.substring(0, 50) + '...'
          : message.content;
      case 'image':
        return 'ðŸ“· Image';
      case 'file':
        return 'ðŸ“Ž File';
      case 'audio':
        return 'ðŸŽµ Voice message';
      case 'video':
        return 'ðŸŽ¥ Video';
      case 'location':
        return 'ðŸ“ Location';
      case 'system':
        return message.content;
      default:
        return 'New message';
    }
  }

  private generateSystemMessageContent(systemData: SystemMessageData): string {
    switch (systemData.type) {
      case 'user_joined':
        return `${systemData.userName || 'Someone'} joined the conversation`;
      case 'user_left':
        return `${systemData.userName || 'Someone'} left the conversation`;
      case 'conversation_created':
        return 'Conversation created';
      case 'listing_shared':
        return 'A listing was shared';
      case 'booking_created':
        return 'A booking was created';
      case 'booking_confirmed':
        return 'Booking confirmed';
      case 'booking_cancelled':
        return 'Booking cancelled';
      case 'payment_received':
        return 'Payment received';
      case 'service_completed':
        return 'Service completed';
      default:
        return 'System message';
    }
  }

  // =============================================
  // MAPPING METHODS
  // =============================================

  private mapConversation(data: any): Conversation {
    return {
      id: data.id,
      type: data.type,
      title: data.title,
      description: data.description,
      avatarUrl: data.avatar_url,
      lastMessageId: data.last_message_id,
      lastMessageAt: data.last_message_at,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
      createdBy: data.created_by,
      isArchived: data.is_archived,
      relatedListingId: data.related_listing_id,
      relatedBookingId: data.related_booking_id,
      conversationContext: data.conversation_context
    };
  }

  private mapParticipant(data: any): ConversationParticipant {
    return {
      id: data.id,
      conversationId: data.conversation_id,
      userId: data.user_id,
      userName: data.users?.full_name,
      userAvatar: data.users?.avatar_url,
      role: data.role,
      joinedAt: data.joined_at,
      lastReadAt: data.last_read_at,
      lastSeenAt: data.last_seen_at,
      isMuted: data.is_muted,
      isArchived: data.is_archived,
      notificationSettings: data.notification_settings || {
        push: true,
        email: false,
        inApp: true
      }
    };
  }

  private mapMessage(data: any): Message {
    return {
      id: data.id,
      conversationId: data.conversation_id,
      senderId: data.sender_id,
      senderName: data.sender_name || data.users?.full_name,
      senderAvatar: data.sender_avatar || data.users?.avatar_url,
      content: data.content,
      messageType: data.message_type,
      attachments: data.attachments || [],
      replyToId: data.reply_to_id,
      replyToContent: data.reply_to_content || data.reply_messages?.content,
      replyToSenderName: data.reply_to_sender_name || data.reply_messages?.users?.full_name,
      systemData: data.system_data,
      createdAt: data.created_at,
      editedAt: data.edited_at,
      deletedAt: data.deleted_at
    };
  }

  private mapTypingIndicator(data: any): TypingIndicator {
    return {
      id: data.id,
      conversationId: data.conversation_id,
      userId: data.user_id,
      userName: data.users?.full_name,
      isTyping: data.is_typing,
      updatedAt: data.updated_at
    };
  }

  // =============================================
  // CLEANUP
  // =============================================

  /**
   * Cleanup subscriptions and timers
   */
  cleanup(): void {
    // Unsubscribe from all channels
    for (const [channelName, channel] of this.channels) {
      channel.unsubscribe();
    }
    this.channels.clear();

    // Clear all typing timeouts
    for (const timeout of this.typingTimeouts.values()) {
      clearTimeout(timeout);
    }
    this.typingTimeouts.clear();
  }
}

// Export singleton instance
export const messagingService = MessagingService.getInstance();
