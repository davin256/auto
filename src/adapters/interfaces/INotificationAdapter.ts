export interface NotificationPayload {
  title: string;
  message: string;
  data?: Record<string, any>;
  sound?: boolean;
  badge?: boolean;
  priority?: 'low' | 'normal' | 'high';
  category?: string;
}

export interface ScheduledNotificationPayload extends NotificationPayload {
  scheduleAt: Date;
  identifier?: string;
}

export interface NotificationToken {
  token: string;
  platform: 'ios' | 'android' | 'web';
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
  results: NotificationResult[];
  successCount: number;
  errorCount: number;
}

export interface NotificationPreferences {
  push: boolean;
  email: boolean;
  sms: boolean;
  marketing: boolean;
  categories: {
    [category: string]: boolean;
  };
}

export interface INotificationAdapter {
  /**
   * Initialize the notification system
   */
  initialize(config?: any): Promise<boolean>;

  /**
   * Register for push notifications and get token
   */
  registerForPushNotifications(): Promise<NotificationToken | null>;

  /**
   * Send immediate notification
   */
  sendNotification(payload: NotificationPayload): Promise<NotificationResult>;

  /**
   * Send notifications to multiple recipients
   */
  sendBatchNotifications(tokens: string[], payload: NotificationPayload): Promise<BatchNotificationResult>;

  /**
   * Schedule a notification for later delivery
   */
  scheduleNotification(payload: ScheduledNotificationPayload): Promise<NotificationResult>;

  /**
   * Cancel a scheduled notification
   */
  cancelScheduledNotification(identifier: string): Promise<boolean>;

  /**
   * Get all pending scheduled notifications
   */
  getPendingNotifications(): Promise<ScheduledNotificationPayload[]>;

  /**
   * Clear all delivered notifications
   */
  clearAllNotifications(): Promise<void>;

  /**
   * Set badge count (mobile only)
   */
  setBadgeCount(count: number): Promise<void>;

  /**
   * Check if notifications are enabled
   */
  areNotificationsEnabled(): Promise<boolean>;

  /**
   * Request notification permissions
   */
  requestPermissions(): Promise<boolean>;

  /**
   * Check if the adapter supports the current platform
   */
  isSupported(): boolean;

  /**
   * Set up notification listeners
   */
  setupNotificationListeners(
    onReceived?: (notification: any) => void,
    onOpened?: (response: any) => void
  ): void;

  /**
   * Remove notification listeners
   */
  removeNotificationListeners(): void;
}