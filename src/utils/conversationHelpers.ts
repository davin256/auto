import { router } from 'expo-router';
import { Alert } from 'react-native';
import { supabase } from '@/src/services/supabase';
import { messagingService } from '@/src/services/messagingService';
import { CreateConversationRequest, ServiceInquiryContext } from '@/src/types/messaging';

/**
 * Helper functions for creating and managing conversations
 */

export interface StartProviderConversationOptions {
  providerId: string;
  providerName: string;
  clientId: string;
  listingId?: string;
  listingTitle?: string;
  serviceType?: string;
  initialMessage?: string;
}

/**
 * Start a conversation with a provider about a service/listing
 */
export const startProviderConversation = async (options: StartProviderConversationOptions) => {
  const {
    providerId,
    providerName,
    clientId,
    listingId,
    listingTitle,
    serviceType,
    initialMessage
  } = options;

  try {
    // Check if conversation already exists
    const existingConversation = await findExistingConversation(clientId, providerId, listingId);
    
    if (existingConversation) {
      // Navigate to existing conversation
      router.push(`/conversation/${existingConversation.id}`);
      return existingConversation;
    }

    // Create conversation context
    const conversationContext: ServiceInquiryContext | undefined = listingId ? {
      listingId,
      listingTitle: listingTitle || 'Service Inquiry',
      serviceType: serviceType || 'General Service',
      inquiryDetails: initialMessage,
      urgency: 'medium'
    } : undefined;

    // Create conversation request
    const conversationRequest: CreateConversationRequest = {
      type: 'direct',
      title: listingTitle ? `${listingTitle} - Service Inquiry` : `Chat with ${providerName}`,
      participantIds: [clientId, providerId],
      relatedListingId: listingId,
      conversationContext
    };

    // Create the conversation
    const conversationResult = await messagingService.createConversation(conversationRequest);
    console.log('conversationResult', conversationResult);
    if (!conversationResult.success) {
      throw new Error(conversationResult.error?.message || 'Failed to create conversation');
    }

    const conversation = conversationResult.data;
    if (!conversation) {
      throw new Error('Failed to create conversation: no data returned');
    }

    // Send initial message if provided
    if (initialMessage) {
      const messageResult = await messagingService.sendMessage({
        conversationId: conversation.id,
        content: initialMessage,
        messageType: 'text'
      });

      if (!messageResult.success || !messageResult.data) {
        console.warn('Failed to send initial message:', messageResult.error?.message);
      }
    }

    // Navigate to the new conversation
    router.push(`/conversation/${conversation.id}`);
    return conversation;

  } catch (error) {
    console.error('Error starting provider conversation:', error);
    Alert.alert('Error', 'Failed to start conversation. Please try again.');
    throw error;
  }
};

/**
 * Find existing conversation between client and provider for a specific listing
 */
const findExistingConversation = async (clientId: string, providerId: string, listingId?: string) => {
  try {
    // Query database for existing conversations
    const { data: conversations } = await supabase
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
    
    if (conversations) {
      for (const conv of conversations) {
        // Check if there's a conversation with the provider for this listing
        const { data: otherParticipant } = await supabase
          .from('conversation_participants')
          .select('user_id')
          .eq('conversation_id', conv.conversation_id)
          .eq('user_id', providerId)
          .single();
        
        if (otherParticipant && conv.conversations[0]?.related_listing_id === listingId) {
          return conv.conversations[0];
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error finding existing conversation:', error);
    return null;
  }
};

/**
 * Create a service inquiry conversation with pre-filled context
 */
export const createServiceInquiry = async (options: {
  providerId: string;
  providerName: string;
  clientId: string;
  listingId: string;
  listingTitle: string;
  serviceType: string;
  inquiryMessage: string;
}) => {
  const inquiryTemplate = `Hi ${options.providerName},

I'm interested in your ${options.serviceType} service: "${options.listingTitle}"

${options.inquiryMessage}

Could you please provide more details about:
- Availability
- Pricing
- What's included in the service

Thank you!`;

  return startProviderConversation({
    ...options,
    initialMessage: inquiryTemplate
  });
};

/**
 * Quick contact a provider with a standard greeting
 */
export const quickContactProvider = async (options: {
  providerId: string;
  providerName: string;
  clientId: string;
  listingId?: string;
  listingTitle?: string;
}) => {
  const greetingMessage = `Hi ${options.providerName}! I saw your ${options.listingTitle ? `listing for "${options.listingTitle}"` : 'services'} and I'm interested. Could you tell me more about your availability and pricing?`;
  console.log('phase 2 message creation');
  console.log(options);
  
  return startProviderConversation({
    ...options,
    serviceType: 'General Inquiry',
    initialMessage: greetingMessage
  });
};

/**
 * Start a booking discussion conversation
 */
export const startBookingDiscussion = async (options: {
  providerId: string;
  providerName: string;
  clientId: string;
  bookingId: string;
  serviceTitle: string;
}) => {
  const bookingMessage = `Hi ${options.providerName}, I'd like to discuss my booking for "${options.serviceTitle}". Please let me know if you have any questions or if we need to coordinate anything.`;

  return startProviderConversation({
    providerId: options.providerId,
    providerName: options.providerName,
    clientId: options.clientId,
    serviceType: 'Booking Discussion',
    initialMessage: bookingMessage
  });
};

/**
 * Generate conversation title based on context
 */
export const generateConversationTitle = (
  providerName: string, 
  listingTitle?: string, 
  serviceType?: string
): string => {
  if (listingTitle) {
    return `${listingTitle} - Service Inquiry`;
  }
  
  if (serviceType && serviceType !== 'General Service') {
    return `${serviceType} with ${providerName}`;
  }
  
  return `Chat with ${providerName}`;
};

/**
 * Check if user can contact this provider
 */
export const canContactProvider = (clientId: string, providerId: string): boolean => {
  // Basic checks
  if (!clientId || !providerId) return false;
  if (clientId === providerId) return false; // Can't contact yourself
  
  // Add additional business logic here if needed
  // e.g., subscription checks, blocked users, etc.
  
  return true;
};