export interface NotificationData {
  [key: string]: string | number | boolean | object;
}

export interface BaseNotification {
  id?: string;
  title: string;
  body: string;
  data?: NotificationData;
  categoryId?: string;
  sound?: boolean | string;
  vibrate?: boolean;
  priority?: 'min' | 'low' | 'default' | 'high' | 'max';
  color?: string;
  icon?: string;
  image?: string;
  badge?: number;
  sticky?: boolean;
  autoDismiss?: boolean;
  channelId?: string;
}

export interface ScheduledNotification extends BaseNotification {
  trigger: {
    type: 'date' | 'time' | 'calendar' | 'location' | 'daily' | 'weekly';
    date?: Date;
    seconds?: number;
    hour?: number;
    minute?: number;
    weekday?: number;
    day?: number;
    month?: number;
    repeats?: boolean;
    latitude?: number;
    longitude?: number;
    radius?: number;
  };
}

export interface PushNotificationToken {
  token: string;
  platform: 'ios' | 'android' | 'web';
  userId?: string;
  deviceId?: string;
  createdAt: string;
  lastUsed?: string;
}

export interface NotificationPreferences {
  userId: string;
  categories: {
    [key in NotificationCategory]: boolean;
  };
  quietHours?: {
    enabled: boolean;
    start: string; // HH:MM format
    end: string;   // HH:MM format
  };
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  badgeEnabled: boolean;
  previewEnabled: boolean; // Show preview on lock screen
}

export type NotificationCategory = 
  | 'booking_updates'
  | 'payment_updates' 
  | 'provider_updates'
  | 'marketing'
  | 'system_updates'
  | 'messages'
  | 'reviews'
  | 'promotions'
  | 'reminders';

export interface MarketplaceNotification extends BaseNotification {
  type: MarketplaceNotificationType;
  userId: string;
  relatedId?: string; // bookingId, providerId, etc.
  relatedType?: 'booking' | 'listing' | 'provider' | 'payment' | 'review';
  actionUrl?: string;
  expiresAt?: string;
  readAt?: string;
  createdAt: string;
}

export type MarketplaceNotificationType = 
  // Booking related
  | 'booking_confirmed'
  | 'booking_cancelled' 
  | 'booking_completed'
  | 'booking_reminder'
  | 'booking_payment_due'
  | 'booking_rescheduled'
  
  // Provider related  
  | 'provider_application_approved'
  | 'provider_application_rejected'
  | 'provider_subscription_expiring'
  | 'provider_new_booking'
  | 'provider_payment_received'
  | 'provider_review_received'
  
  // Payment related
  | 'payment_successful'
  | 'payment_failed' 
  | 'payment_refunded'
  | 'subscription_renewed'
  | 'subscription_cancelled'
  
  // Social/Reviews
  | 'review_reminder'
  | 'review_reply'
  | 'new_message'
  
  // Marketing/Promotions
  | 'promotional_offer'
  | 'seasonal_promotion'
  | 'loyalty_reward'
  
  // System
  | 'maintenance_notice'
  | 'feature_announcement'
  | 'security_alert';

export interface NotificationTemplate {
  type: string;
  category: NotificationCategory;
  priority: BaseNotification['priority'];
  title: string;
  body: string;
  actionUrl?: string;
  sound?: boolean;
  vibrate?: boolean;
  color?: string;
  icon?: string;
  channelId?: string;
}

export interface NotificationResult {
  success: boolean;
  notificationId?: string;
  error?: {
    message: string;
    code?: string;
  };
}

export interface BatchNotificationResult {
  success: boolean;
  results: {
    successful: string[];
    failed: Array<{
      userId: string;
      error: string;
    }>;
  };
  error?: {
    message: string;
    code?: string;
  };
}

export interface NotificationChannel {
  id: string;
  name: string;
  description: string;
  importance: 'min' | 'low' | 'default' | 'high' | 'max';
  sound?: string;
  vibrationPattern?: number[];
  lightColor?: string;
  bypassDnd?: boolean;
  showBadge?: boolean;
}

export interface NotificationSettings {
  channels: NotificationChannel[];
  defaultChannel: string;
  badgeCount: number;
  lastCleared?: string;
}

export interface NotificationAnalytics {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  dismissed: number;
  conversionRate: number;
  clickThroughRate: number;
  byCategory: {
    [key in NotificationCategory]?: {
      sent: number;
      opened: number;
      clicked: number;
    };
  };
}

// Marketing campaign + audiences
export interface AudienceFilters {
  role?: 'client' | 'provider';
  userIds?: string[];
  city?: string;
  verified_only?: boolean; // providers only
  minRating?: number;      // providers only
  activeWithinDays?: number; // users.updated_at within N days
}

export interface CampaignResult {
  campaignId: string;
  total: number;
  sent: number;
  failed: number;
  skipped: number;
}

export interface ReminderResult {
  sent: number;
  failed: number;
  scheduled: number;
}

export interface OfferData {
  promoId?: string;
  discount?: number;
  serviceName?: string;
  title?: string;
  description?: string;
}
