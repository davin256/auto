// =============================================
// MESSAGING SYSTEM TYPES
// =============================================

export interface BaseMessage {
  id: string;
  content: string;
  messageType: 'text' | 'image' | 'file' | 'audio' | 'video' | 'location' | 'system';
  createdAt: string;
  editedAt?: string;
  deletedAt?: string;
}

export interface Message extends BaseMessage {
  conversationId: string;
  senderId: string;
  senderName?: string;
  senderAvatar?: string;
  attachments?: MessageAttachment[];
  replyToId?: string;
  replyToContent?: string;
  replyToSenderName?: string;
  systemData?: Record<string, any>;
}

export interface MessageAttachment {
  type: 'image' | 'file' | 'audio' | 'video';
  url: string;
  fileName: string;
  size: number;
  mimeType?: string;
  thumbnailUrl?: string;
}

export interface Conversation {
  id: string;
  type: 'direct' | 'group';
  title?: string;
  description?: string;
  avatarUrl?: string;
  lastMessageId?: string;
  lastMessageAt: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  isArchived: boolean;
  relatedListingId?: string;
  relatedBookingId?: string;
  conversationContext?: Record<string, any>;
}

export interface ConversationParticipant {
  id: string;
  conversationId: string;
  userId: string;
  userName?: string;
  userAvatar?: string;
  role: 'owner' | 'admin' | 'member';
  joinedAt: string;
  lastReadAt: string;
  lastSeenAt: string;
  isMuted: boolean;
  isArchived: boolean;
  notificationSettings: {
    push: boolean;
    email: boolean;
    inApp: boolean;
  };
}

export interface ConversationWithDetails extends Conversation {
  participants: ConversationParticipant[];
  unreadCount: number;
  lastMessage?: Message;
  otherParticipant?: ConversationParticipant; // For direct conversations
}

export interface MessageStatus {
  id: string;
  messageId: string;
  userId: string;
  status: 'sent' | 'delivered' | 'read';
  timestamp: string;
}

export interface TypingIndicator {
  id: string;
  conversationId: string;
  userId: string;
  userName?: string;
  isTyping: boolean;
  updatedAt: string;
}

// =============================================
// API RESPONSE TYPES
// =============================================

export interface MessageResult {
  success: boolean;
  data?: Message;
  error?: {
    message: string;
    code?: string;
  };
}

export interface ConversationResult {
  success: boolean;
  data?: ConversationWithDetails;
  error?: {
    message: string;
    code?: string;
  };
}

export interface MessagesResult {
  success: boolean;
  data?: {
    messages: Message[];
    hasMore: boolean;
    nextCursor?: string;
  };
  error?: {
    message: string;
    code?: string;
  };
}

export interface ConversationsResult {
  success: boolean;
  data?: {
    conversations: ConversationWithDetails[];
    hasMore: boolean;
    nextCursor?: string;
  };
  error?: {
    message: string;
    code?: string;
  };
}

// =============================================
// REQUEST TYPES
// =============================================

export interface CreateConversationRequest {
  type: 'direct' | 'group';
  title?: string;
  description?: string;
  participantIds: string[];
  relatedListingId?: string;
  relatedBookingId?: string;
  conversationContext?: Record<string, any>;
}

export interface SendMessageRequest {
  conversationId: string;
  content: string;
  messageType?: 'text' | 'image' | 'file' | 'audio' | 'video' | 'location';
  attachments?: MessageAttachment[];
  replyToId?: string;
}

export interface UpdateMessageRequest {
  messageId: string;
  content: string;
}

export interface MessagesQuery {
  conversationId: string;
  limit?: number;
  cursor?: string;
  order?: 'asc' | 'desc';
}

export interface ConversationsQuery {
  userId: string;
  limit?: number;
  cursor?: string;
  includeArchived?: boolean;
}

export interface SearchMessagesQuery {
  query: string;
  conversationId?: string;
  fromUserId?: string;
  messageType?: string;
  limit?: number;
  cursor?: string;
}

// =============================================
// REAL-TIME SUBSCRIPTION TYPES
// =============================================

export interface MessageSubscriptionData {
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
  new?: Message;
  old?: Message;
}

export interface TypingSubscriptionData {
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
  new?: TypingIndicator;
  old?: TypingIndicator;
}

export interface ConversationSubscriptionData {
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
  new?: Conversation;
  old?: Conversation;
}

// =============================================
// MESSAGING SERVICE OPTIONS
// =============================================

export interface MessagingServiceOptions {
  enableRealtime?: boolean;
  enableTypingIndicators?: boolean;
  enableMessageStatus?: boolean;
  enableNotifications?: boolean;
  typingTimeout?: number; // seconds
  messagePageSize?: number;
  conversationPageSize?: number;
}

// =============================================
// SYSTEM MESSAGE TYPES
// =============================================

export type SystemMessageType = 
  | 'user_joined' 
  | 'user_left' 
  | 'conversation_created'
  | 'listing_shared'
  | 'booking_created'
  | 'booking_confirmed'
  | 'booking_cancelled'
  | 'payment_received'
  | 'service_completed';

export interface SystemMessageData {
  type: SystemMessageType;
  userId?: string;
  userName?: string;
  relatedId?: string;
  metadata?: Record<string, any>;
}

// =============================================
// CONVERSATION CONTEXT TYPES
// =============================================

export interface ServiceInquiryContext {
  listingId: string;
  listingTitle: string;
  serviceType: string;
  inquiryDetails?: string;
  preferredDate?: string;
  urgency?: 'low' | 'medium' | 'high';
}

export interface BookingContext {
  bookingId: string;
  serviceId: string;
  scheduledDate: string;
  status: string;
  totalAmount?: number;
}

// =============================================
// NOTIFICATION INTEGRATION TYPES
// =============================================

export interface MessageNotificationData {
  conversationId: string;
  messageId: string;
  senderName: string;
  messagePreview: string;
  conversationTitle?: string;
  messageType: string;
}

export interface ConversationNotificationData {
  conversationId: string;
  conversationTitle?: string;
  participantCount: number;
  createdByName: string;
}