import { NotificationChannel, NotificationTemplate, NotificationCategory } from '@/src/types/notifications';

// Notification Channels Configuration
export const NOTIFICATION_CHANNELS: NotificationChannel[] = [
  {
    id: 'booking_updates',
    name: 'Booking Updates', 
    description: 'Updates about your service bookings',
    importance: 'high',
    sound: 'default',
    vibrationPattern: [250, 250, 250, 250],
    lightColor: '#007AFF',
    showBadge: true,
  },
  {
    id: 'payment_updates',
    name: 'Payment Updates',
    description: 'Payment confirmations and updates',
    importance: 'high', 
    sound: 'default',
    showBadge: true,
  },
  {
    id: 'provider_updates',
    name: 'Provider Updates',
    description: 'Updates for service providers',
    importance: 'high',
    sound: 'default',
    showBadge: true,
  },
  {
    id: 'messages',
    name: 'Messages',
    description: 'Chat messages and communications',
    importance: 'high',
    sound: 'message_tone',
    vibrationPattern: [100, 200, 100],
    showBadge: true,
  },
  {
    id: 'reviews',
    name: 'Reviews & Ratings',
    description: 'Review requests and responses',
    importance: 'default',
    sound: 'default',
    showBadge: true,
  },
  {
    id: 'promotions',
    name: 'Promotions & Offers',
    description: 'Special offers and promotional content',
    importance: 'low',
    sound: 'soft_chime',
    showBadge: false,
  },
  {
    id: 'reminders',
    name: 'Reminders',
    description: 'Service reminders and appointments',
    importance: 'default',
    sound: 'gentle_reminder',
    showBadge: true,
  },
  {
    id: 'system_updates',
    name: 'System Updates',
    description: 'App updates and system notifications',
    importance: 'low',
    sound: 'none',
    showBadge: false,
  },
];

// Default Notification Preferences
export const DEFAULT_NOTIFICATION_PREFERENCES = {
  categories: {
    booking_updates: true,
    payment_updates: true,
    provider_updates: true,
    messages: true,
    reviews: true,
    promotions: false, // Disabled by default
    reminders: true,
    marketing: false,  // Disabled by default
    system_updates: true,
  } as Record<NotificationCategory, boolean>,
  quietHours: {
    enabled: true,
    start: '22:00', // 10 PM
    end: '08:00',   // 8 AM
  },
  soundEnabled: true,
  vibrationEnabled: true,
  badgeEnabled: true,
  previewEnabled: true,
};

// Notification Templates
export const NOTIFICATION_TEMPLATES: Record<string, NotificationTemplate> = {
  // Booking Related
  booking_confirmed: {
    type: 'booking_confirmed',
    category: 'booking_updates',
    priority: 'high',
    title: 'Booking Confirmed! 🎉',
    body: 'Your {{serviceName}} appointment is confirmed for {{date}} at {{time}}',
    actionUrl: '/bookings/{{bookingId}}',
    sound: true,
    vibrate: true,
    color: '#27AE60',
    icon: 'calendar_check',
    channelId: 'booking_updates',
  },
  
  booking_cancelled: {
    type: 'booking_cancelled', 
    category: 'booking_updates',
    priority: 'high',
    title: 'Booking Cancelled',
    body: 'Your {{serviceName}} appointment for {{date}} has been cancelled',
    actionUrl: '/bookings/{{bookingId}}',
    sound: true,
    vibrate: true,
    color: '#E74C3C',
    icon: 'calendar_x',
    channelId: 'booking_updates',
  },

  booking_reminder: {
    type: 'booking_reminder',
    category: 'reminders', 
    priority: 'high',
    title: 'Appointment Reminder ⏰',
    body: 'Your {{serviceName}} appointment is in {{timeUntil}}',
    actionUrl: '/bookings/{{bookingId}}',
    sound: true,
    vibrate: true,
    color: '#F39C12',
    icon: 'clock',
    channelId: 'reminders',
  },

  booking_completed: {
    type: 'booking_completed',
    category: 'booking_updates',
    priority: 'default',
    title: 'Service Completed ✅',
    body: 'Your {{serviceName}} has been completed. Please rate your experience!',
    actionUrl: '/reviews/create/{{bookingId}}',
    sound: true,
    color: '#27AE60',
    icon: 'check_circle',
    channelId: 'booking_updates',
  },

  // Provider Related
  provider_new_booking: {
    type: 'provider_new_booking',
    category: 'provider_updates',
    priority: 'high',
    title: 'New Booking Request 📅',
    body: 'You have a new booking request for {{serviceName}} on {{date}}',
    actionUrl: '/provider/bookings/{{bookingId}}',
    sound: true,
    vibrate: true,
    color: '#007AFF',
    icon: 'calendar_plus',
    channelId: 'provider_updates',
  },

  provider_application_approved: {
    type: 'provider_application_approved',
    category: 'provider_updates',
    priority: 'high',
    title: 'Application Approved! 🎉',
    body: 'Congratulations! Your provider application has been approved. Welcome to Auto Swift!',
    actionUrl: '/provider/dashboard',
    sound: true,
    vibrate: true,
    color: '#27AE60',
    icon: 'check_shield',
    channelId: 'provider_updates',
  },

  provider_payment_received: {
    type: 'provider_payment_received',
    category: 'payment_updates',
    priority: 'default',
    title: 'Payment Received 💰',
    body: 'You received ${{amount}} for {{serviceName}}',
    actionUrl: '/provider/earnings',
    sound: true,
    color: '#27AE60',
    icon: 'dollar_circle',
    channelId: 'payment_updates',
  },

  // Payment Related
  payment_successful: {
    type: 'payment_successful',
    category: 'payment_updates',
    priority: 'high',
    title: 'Payment Successful ✅',
    body: 'Your payment of ${{amount}} for {{serviceName}} was processed successfully',
    actionUrl: '/payments/{{paymentId}}',
    sound: true,
    color: '#27AE60',
    icon: 'credit_card_check',
    channelId: 'payment_updates',
  },

  payment_failed: {
    type: 'payment_failed',
    category: 'payment_updates',
    priority: 'high',
    title: 'Payment Failed ❌',
    body: 'Your payment of ${{amount}} could not be processed. Please update your payment method.',
    actionUrl: '/payment-methods',
    sound: true,
    vibrate: true,
    color: '#E74C3C',
    icon: 'credit_card_x',
    channelId: 'payment_updates',
  },

  subscription_expiring: {
    type: 'provider_subscription_expiring',
    category: 'provider_updates',
    priority: 'default',
    title: 'Subscription Expiring Soon',
    body: 'Your {{planName}} subscription expires in {{daysLeft}} days',
    actionUrl: '/provider/subscription',
    sound: false,
    color: '#F39C12',
    icon: 'warning_triangle',
    channelId: 'provider_updates',
  },

  // Messages & Reviews
  new_message: {
    type: 'new_message',
    category: 'messages',
    priority: 'high',
    title: '💬 New Message',
    body: '{{senderName}}: {{messagePreview}}',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#007AFF',
    icon: 'message_circle',
    channelId: 'messages',
  },

  new_conversation: {
    type: 'new_conversation',
    category: 'messages',
    priority: 'high',
    title: '💬 New Conversation Started',
    body: '{{createdByName}} started a conversation: {{conversationTitle}}',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#007AFF',
    icon: 'message_plus',
    channelId: 'messages',
  },

  message_image: {
    type: 'message_image',
    category: 'messages',
    priority: 'high',
    title: '📷 Photo from {{senderName}}',
    body: 'Sent you a photo',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#007AFF',
    icon: 'image',
    channelId: 'messages',
  },

  message_file: {
    type: 'message_file',
    category: 'messages',
    priority: 'high',
    title: '📎 File from {{senderName}}',
    body: 'Sent you a file: {{fileName}}',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#007AFF',
    icon: 'paperclip',
    channelId: 'messages',
  },

  message_missed_call: {
    type: 'message_missed_call',
    category: 'messages',
    priority: 'high',
    title: '📞 Missed Call',
    body: 'Missed call from {{senderName}}',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#FF3B30',
    icon: 'phone_missed',
    channelId: 'messages',
  },

  // Service Inquiry Messages
  service_inquiry_message: {
    type: 'service_inquiry_message',
    category: 'messages',
    priority: 'high',
    title: '🔧 Service Inquiry',
    body: '{{senderName}} is interested in your {{serviceName}}',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#34C759',
    icon: 'message_service',
    channelId: 'messages',
  },

  booking_discussion_message: {
    type: 'booking_discussion_message',
    category: 'messages',
    priority: 'high',
    title: '📅 Booking Discussion',
    body: '{{senderName}} sent a message about your booking',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#FF9500',
    icon: 'calendar_message',
    channelId: 'messages',
  },

  // Provider-Client Communication
  provider_message: {
    type: 'provider_message',
    category: 'messages',
    priority: 'high',
    title: '🔧 Message from Provider',
    body: '{{providerName}}: {{messagePreview}}',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#007AFF',
    icon: 'message_wrench',
    channelId: 'messages',
  },

  client_message: {
    type: 'client_message',
    category: 'messages',
    priority: 'high',
    title: '💬 Message from Client',
    body: '{{clientName}}: {{messagePreview}}',
    actionUrl: '/conversation/{{conversationId}}',
    sound: true,
    vibrate: true,
    color: '#007AFF',
    icon: 'message_user',
    channelId: 'messages',
  },

  review_received: {
    type: 'provider_review_received',
    category: 'reviews',
    priority: 'default',
    title: 'New Review Received ⭐',
    body: 'You received a {{rating}}-star review for {{serviceName}}',
    actionUrl: '/provider/reviews',
    sound: true,
    color: '#F39C12',
    icon: 'star',
    channelId: 'reviews',
  },

  review_reminder: {
    type: 'review_reminder',
    category: 'reminders',
    priority: 'low',
    title: 'How was your service? ⭐',
    body: 'Please rate your experience with {{providerName}} for {{serviceName}}',
    actionUrl: '/reviews/create/{{bookingId}}',
    sound: false,
    color: '#F39C12',
    icon: 'star_outline',
    channelId: 'reviews',
  },

  // Promotions
  promotional_offer: {
    type: 'promotional_offer',
    category: 'promotions',
    priority: 'low',
    title: '🎉 Special Offer!',
    body: 'Get {{discount}}% off {{serviceName}} - Limited time only!',
    actionUrl: '/promotions/{{promoId}}',
    sound: false,
    color: '#E91E63',
    icon: 'gift',
    channelId: 'promotions',
  },

  loyalty_reward: {
    type: 'loyalty_reward',
    category: 'promotions',
    priority: 'default',
    title: 'Loyalty Reward Earned! 🎁',
    body: 'You earned {{points}} points! Use them for discounts on your next service.',
    actionUrl: '/rewards',
    sound: true,
    color: '#9C27B0',
    icon: 'trophy',
    channelId: 'promotions',
  },

  // System
  maintenance_notice: {
    type: 'maintenance_notice',
    category: 'system_updates',
    priority: 'low',
    title: 'Scheduled Maintenance',
    body: 'Auto Swift will be undergoing maintenance from {{startTime}} to {{endTime}}',
    sound: false,
    color: '#607D8B',
    icon: 'wrench',
    channelId: 'system_updates',
  },

  feature_announcement: {
    type: 'feature_announcement',
    category: 'system_updates',
    priority: 'low',
    title: '🆕 New Feature Available!',
    body: '{{featureName}} - {{featureDescription}}',
    actionUrl: '/features/{{featureId}}',
    sound: false,
    color: '#4CAF50',
    icon: 'sparkles',
    channelId: 'system_updates',
  },
};

// Export commonly used values
export const DEFAULT_SOUND = 'default';
export const DEFAULT_VIBRATION_PATTERN = [250, 250, 250, 250];
export const DEFAULT_CHANNEL_ID = 'default';
export const MAX_NOTIFICATION_BODY_LENGTH = 150;
export const MAX_NOTIFICATION_TITLE_LENGTH = 50;

// Notification Scheduling Presets
export const REMINDER_PRESETS = {
  APPOINTMENT_24H: { hours: 24 },
  APPOINTMENT_2H: { hours: 2 }, 
  APPOINTMENT_30MIN: { minutes: 30 },
  REVIEW_REMINDER: { hours: 24 }, // After service completion
  SUBSCRIPTION_EXPIRY: { days: 7 }, // 7 days before expiry
  PAYMENT_DUE: { days: 1 }, // 1 day before due date
};