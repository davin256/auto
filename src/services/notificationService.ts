import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
// Removed circular import - use dependency injection instead
import { supabase } from '@/src/services/supabase';
import { FirebaseInitializer } from '@/src/services/firebase';
import {
  BaseNotification,
  ScheduledNotification,
  NotificationResult,
  BatchNotificationResult,
  PushNotificationToken,
  NotificationPreferences,
  MarketplaceNotification,
  MarketplaceNotificationType,
  NotificationAnalytics,
} from '@/src/types/notifications';
import {
  NOTIFICATION_CHANNELS,
  NOTIFICATION_TEMPLATES,
  DEFAULT_NOTIFICATION_PREFERENCES,
  REMINDER_PRESETS,
} from '@/src/config/notifications';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async (notification) => {
    const { data } = notification.request.content;
    
    // Check if app is in foreground and user preferences
    const isInForeground = (await Notifications.getPresentedNotificationsAsync()).length === 0;
    
    return {
      shouldShowAlert: true,
      shouldPlaySound: data?.sound !== false,
      shouldSetBadge: data?.badge !== false,
      // iOS-specific behavior (Expo SDK 53+)
      shouldShowBanner: true,
      shouldShowList: true,
    } as Notifications.NotificationBehavior;
  },
});

export class NotificationService {
  private static instance: NotificationService;
  private expoPushToken: string | null = null;
  private notificationListener: any = null;
  private responseListener: any = null;
  private isInitialized: boolean = false;
  private initializationPromise: Promise<boolean> | null = null;

  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  /**
   * Initialize notification service
   */
  async initialize(userId?: string): Promise<boolean> {
    // Return existing promise if already initializing
    if (this.initializationPromise) {
      console.log('🔔 NotificationService: Initialization already in progress, waiting...');
      return this.initializationPromise;
    }

    // Return true if already initialized
    if (this.isInitialized) {
      console.log('🔔 NotificationService: Already initialized ✅');
      return true;
    }

    // Start initialization
    console.log('🔔 NotificationService: Starting initialization...');
    this.initializationPromise = this._performInitialization(userId);
    return this.initializationPromise;
  }

  private async _performInitialization(userId?: string): Promise<boolean> {
    try {
      console.log(`🔔 NotificationService: User ID: ${userId ? userId.substring(0, 8) + '...' : 'None'}`);
      
      // Register for push notifications token
      const token = await this.registerForPushNotificationsAsync();
      if (token && userId) {
        console.log('🔔 NotificationService: Saving token to database...');
        await this.saveTokenToDatabase(token, userId);
      } else if (!token) {
        console.warn('🔔 NotificationService: No push token obtained - continuing without push notifications');
      } else if (!userId) {
        console.warn('🔔 NotificationService: No user ID provided - skipping token save');
      }

      // Create notification channels (Android)
      if (Platform.OS === 'android') {
        console.log('🔔 NotificationService: Creating Android notification channels...');
        await this.createNotificationChannels();
      }

      // Set up listeners
      console.log('🔔 NotificationService: Setting up notification listeners...');
      this.setupNotificationListeners();

      console.log('🔔 NotificationService: Initialization completed ✅');
      this.isInitialized = true;
      return true;
    } catch (error) {
      console.error('🔔 NotificationService: Failed to initialize notifications:', error);
      this.isInitialized = false;
      return false;
    } finally {
      this.initializationPromise = null;
    }
  }

  /**
   * Register for push notifications and get token
   */
  private async registerForPushNotificationsAsync(): Promise<string | null> {
    try {
      let token = null;

      if (Device.isDevice) {
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
          const { status } = await Notifications.requestPermissionsAsync();
          finalStatus = status;
        }

        if (finalStatus !== 'granted') {
          console.warn('Push notification permission denied');
          return null;
        }

        // Check if Firebase is initialized first
        console.log('📱 Push Token: Checking Firebase initialization status...');
        if (!FirebaseInitializer.isInitialized()) {
          console.warn('📱 Push Token: Firebase not initialized, attempting to initialize...');
          const firebaseReady = await FirebaseInitializer.initialize();
          if (!firebaseReady) {
            console.warn('📱 Push Token: Firebase initialization failed, skipping push token registration');
            return null;
          }
        }

        // Get the token with Firebase error handling
        try {
          console.log('📱 Push Token: Requesting Expo push token...');
          const tokenData = await Notifications.getExpoPushTokenAsync({
            projectId: process.env.EXPO_PUBLIC_PROJECT_ID,
          });
          token = tokenData.data;
          this.expoPushToken = token;
          console.log('📱 Push Token: Successfully obtained push token ✅');
          console.log(`📱 Push Token: ${token}`);
        } catch (tokenError: any) {
          // Handle Firebase initialization error gracefully
          if (tokenError.message?.includes('FirebaseApp is not initialized')) {
            console.warn('📱 Push Token: Firebase not initialized for push notifications. Push notifications disabled until Firebase is configured.');
            return null;
          }
          console.error('📱 Push Token: Error getting push token:', tokenError);
          throw tokenError; // Re-throw other errors
        }
      } else {
        console.warn('[NotificationService] Must use physical device for push notifications');
      }

      return token;
    } catch (error) {
      console.error('[NotificationService] Error getting push token', error);
      return null;
    }
  }

  /**
   * Create notification channels for Android
   */
  private async createNotificationChannels(): Promise<void> {
    if (Platform.OS !== 'android') return;

    for (const channel of NOTIFICATION_CHANNELS) {
      await Notifications.setNotificationChannelAsync(channel.id, {
        name: channel.name,
        description: channel.description,
        importance: Notifications.AndroidImportance[channel.importance.toUpperCase() as keyof typeof Notifications.AndroidImportance],
        vibrationPattern: channel.vibrationPattern,
        lightColor: channel.lightColor,
        sound: channel.sound === 'default' ? 'default' : channel.sound || undefined,
        bypassDnd: channel.bypassDnd,
        showBadge: channel.showBadge,
      });
    }
  }

  /**
   * Set up notification listeners
   */
  private setupNotificationListeners(): void {
    // Listen for notifications received while app is foregrounded
    this.notificationListener = Notifications.addNotificationReceivedListener((notification) => {
      console.log('[NotificationService] Notification received (foreground)', { id: notification.request.identifier });
      this.handleNotificationReceived(notification);
    });

    // Listen for user interactions with notifications
    this.responseListener = Notifications.addNotificationResponseReceivedListener((response) => {
      console.log('[NotificationService] Notification clicked', { id: response.notification.request.identifier });
      this.handleNotificationResponse(response);
    });
  }

  /**
   * Handle notification received
   */
  private async handleNotificationReceived(notification: Notifications.Notification): Promise<void> {
    const { data } = notification.request.content;
    console.log('[NotificationService] handleNotificationReceived', { type: data?.type, messageId: data?.messageId });
    
    // Track analytics
    await this.trackNotificationEvent('received', notification.request.identifier, data);
    
    // Update badge count
    if (data?.updateBadge !== false) {
      await this.updateBadgeCount();
    }

    // Messaging integration: mark message as delivered when received on device
    try {
      if (data?.type === 'new_message' && data?.messageId) {
        const { messagingService } = await import('@/src/services/messagingService');
        await messagingService.updateMessageStatus(String(data.messageId), 'delivered');
      }
    } catch (e) {
      console.error('[NotificationService] Failed to update delivered status from notification', e);
    }
  }

  /**
   * Handle notification response (user tapped)
   */
  private async handleNotificationResponse(response: Notifications.NotificationResponse): Promise<void> {
    const { data } = response.notification.request.content;
    console.log('[NotificationService] handleNotificationResponse', { type: data?.type, conversationId: data?.conversationId });
    
    // Track analytics
    await this.trackNotificationEvent('clicked', response.notification.request.identifier, data);
    
    // Handle navigation if actionUrl is provided
    if (data?.actionUrl) {
      // You can integrate with your navigation system here
      console.log('[NotificationService] Navigate to actionUrl', data.actionUrl);
    }

    // Messaging integration: on tap, optimistically mark conversation read
    try {
      if (data?.type === 'new_message' && data?.conversationId) {
        const { messagingService } = await import('@/src/services/messagingService');
        await messagingService.markConversationAsRead(String(data.conversationId));
      }
    } catch (e) {
      console.error('[NotificationService] Failed to mark conversation as read from notification click', e);
    }
  }

  /**
   * Send a local notification
   */
  async sendLocalNotification(notification: BaseNotification): Promise<NotificationResult> {
    try {
      console.log('[NotificationService] sendLocalNotification', { title: notification.title });
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: notification.title,
          body: notification.body,
          data: notification.data || {},
          sound: notification.sound !== false ? 'default' : undefined,
          badge: notification.badge,
          categoryIdentifier: notification.categoryId,
        },
        trigger: null, // Send immediately
      });

      // Track 'sent' event for local notifications
      try {
        await this.trackNotificationEvent('sent', notificationId, notification.data || {});
      } catch (e) {
        console.warn('[NotificationService] Failed to track sent event for local notification', e);
      }

      return {
        success: true,
        notificationId,
      };
    } catch (error: any) {
      console.error('[NotificationService] Failed to send local notification', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to send local notification',
          code: error.code,
        },
      };
    }
  }

  /**
   * Schedule a notification
   */
  async scheduleNotification(notification: ScheduledNotification): Promise<NotificationResult> {
    try {
      console.log('[NotificationService] scheduleNotification', { title: notification.title, trigger: notification.trigger.type });
      let trigger: any = null;

      switch (notification.trigger.type) {
        case 'date':
          trigger = notification.trigger.date;
          break;
        case 'time':
          trigger = { seconds: notification.trigger.seconds };
          break;
        case 'daily':
          trigger = {
            hour: notification.trigger.hour,
            minute: notification.trigger.minute,
            repeats: true,
          };
          break;
        case 'weekly':
          trigger = {
            weekday: notification.trigger.weekday,
            hour: notification.trigger.hour,
            minute: notification.trigger.minute,
            repeats: true,
          };
          break;
      }

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: notification.title,
          body: notification.body,
          data: notification.data || {},
          sound: notification.sound !== false ? 'default' : undefined,
          badge: notification.badge,
        },
        trigger,
      });

      // Track 'sent' event for scheduled notifications
      try {
        await this.trackNotificationEvent('sent', notificationId, notification.data || {});
      } catch (e) {
        console.warn('[NotificationService] Failed to track sent event for scheduled notification', e);
      }

      return {
        success: true,
        notificationId,
      };
    } catch (error: any) {
      console.error('[NotificationService] Failed to schedule notification', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to schedule notification',
          code: error.code,
        },
      };
    }
  }

  /**
   * Send marketplace notification using template
   */
  async sendMarketplaceNotification(
    type: MarketplaceNotificationType,
    userId: string,
    data: Record<string, any> = {}
  ): Promise<NotificationResult> {
    try {
      console.log('[NotificationService] sendMarketplaceNotification begin', { type, userId });
      const template = NOTIFICATION_TEMPLATES[type];
      if (!template) {
        return {
          success: false,
          error: { message: `Template not found for type: ${type}` },
        };
      }

      // Check user preferences
      const preferences = await this.getUserPreferences(userId);
      if (!preferences.categories[template.category]) {
        return {
          success: false,
          error: { message: 'User has disabled this notification category' },
        };
      }

      // Check quiet hours
      if (await this.isInQuietHours(preferences)) {
        // Store for later delivery
        await this.storeDelayedNotification(type, userId, data);
        return {
          success: true,
          notificationId: 'delayed',
        };
      }

      // Replace template variables
      const title = this.replaceTemplateVariables(template.title, data);
      const body = this.replaceTemplateVariables(template.body, data);
      const actionUrl = template.actionUrl ? this.replaceTemplateVariables(template.actionUrl, data) : '';

      // Create marketplace notification record
      const marketplaceNotification: Omit<MarketplaceNotification, 'id'> = {
        type,
        userId,
        title,
        body,
        data: { ...data, actionUrl },
        relatedId: data.relatedId,
        relatedType: data.relatedType,
        actionUrl,
        createdAt: new Date().toISOString(),
      };

      // Store in database (map fields to match schema)
      const dbNotificationData = {
        user_id: marketplaceNotification.userId,
        title: marketplaceNotification.title,
        message: marketplaceNotification.body,
        type: marketplaceNotification.type,
        related_id: marketplaceNotification.relatedId,
        action_url: marketplaceNotification.actionUrl,
        read_at: null, // null for unread
        created_at: marketplaceNotification.createdAt
      };
      const { data: dbNotification, error: dbError } = await supabase
        .from('notifications')
        .insert([dbNotificationData])
        .select()
        .single();

      if (dbError) {
        console.error('Failed to store notification:', dbError);
      }

      // Track 'sent' event for marketplace notification (DB notification id)
      try {
        await this.trackNotificationEvent('sent', String(dbNotification?.id || ''), {
          ...data,
          userId,
          type,
          category: template.category,
          notificationId: dbNotification?.id,
        });
      } catch (e) {
        console.warn('[NotificationService] Failed to track sent event for marketplace notification', e);
      }

      // Send push notification to user's devices
      const result = await this.sendPushNotificationToUser(userId, {
        title,
        body,
        data: {
          ...data,
          userId,
          category: template.category,
          notificationId: dbNotification?.id,
          actionUrl,
          type,
        },
        sound: template.sound !== false && preferences.soundEnabled,
        priority: template.priority,
        color: template.color,
        channelId: template.channelId,
      });
      console.log('[NotificationService] sendMarketplaceNotification result', { ok: result.success });
      return result;
    } catch (error: any) {
      console.error('[NotificationService] sendMarketplaceNotification failed', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to send marketplace notification',
          code: error.code,
        },
      };
    }
  }

  /**
   * Send push notification to specific user
   */
  private async sendPushNotificationToUser(
    userId: string, 
    notification: BaseNotification
  ): Promise<NotificationResult> {
    try {
      // Get user's push tokens
      const { data: tokens, error } = await supabase
        .from('push_tokens')
        .select('token')
        .eq('user_id', userId)
        .eq('active', true);

      if (error || !tokens || tokens.length === 0) {
        console.warn('[NotificationService] No active push tokens found for user', { userId });
        return {
          success: false,
          error: { message: 'No active push tokens found for user' },
        };
      }

      // Send to Expo Push Service
      const messages = tokens.map((tokenData) => ({
        to: tokenData.token,
        title: notification.title,
        body: notification.body,
        data: notification.data || {},
        sound: notification.sound !== false ? 'default' : undefined,
        priority: notification.priority,
        channelId: notification.channelId,
        badge: notification.badge,
      }));

      // Use Expo's push API (you might want to use their SDK instead)
      console.log('[NotificationService] Sending push via Expo', { tokenCount: tokens.length });
      const response = await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Accept-encoding': 'gzip, deflate',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(messages),
      });

      const result = await response.json();
      console.log('[NotificationService] Expo push response', { status: response.status, id: result.data?.[0]?.id });

      return {
        success: true,
        notificationId: result.data?.[0]?.id,
      };
    } catch (error: any) {
      console.error('[NotificationService] Failed to send push notification', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to send push notification',
          code: error.code,
        },
      };
    }
  }

  /**
   * Send batch notifications
   */
  async sendBatchNotifications(
    type: MarketplaceNotificationType,
    userIds: string[],
    data: Record<string, any> = {}
  ): Promise<BatchNotificationResult> {
    try {
      const successful: string[] = [];
      const failed: Array<{ userId: string; error: string }> = [];

      // Process in batches to avoid overwhelming the service
      const BATCH_SIZE = 100;
      for (let i = 0; i < userIds.length; i += BATCH_SIZE) {
        const batch = userIds.slice(i, i + BATCH_SIZE);
        
        const promises = batch.map(async (userId) => {
          const result = await this.sendMarketplaceNotification(type, userId, data);
          return { userId, result };
        });

        const results = await Promise.all(promises);

        for (const { userId, result } of results) {
          if (result.success) {
            successful.push(userId);
          } else {
            failed.push({
              userId,
              error: result.error?.message || 'Unknown error',
            });
          }
        }
      }

      return {
        success: true,
        results: {
          successful,
          failed,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error: {
          message: error.message || 'Failed to send batch notifications',
          code: error.code,
        },
        results: {
          successful: ["Successful"],
          failed: [
            {
              userId: "Failed",
              error: error.message || 'Unknown error',
            },
          ],
        },
      };
    }
  }

  /**
   * Save push token to database
   */
  private async saveTokenToDatabase(token: string, userId: string): Promise<void> {
    try {
      const tokenData = {
        user_id: userId,
        token,
        platform: Platform.OS as 'ios' | 'android',
        device_id: Device.deviceName || 'unknown',
        active: true,
        updated_at: new Date().toISOString(),
      };

      await supabase
        .from('push_tokens')
        .upsert([tokenData], {
          onConflict: 'user_id,token',
          ignoreDuplicates: false
        });
    } catch (error) {
      console.error('Failed to save push token:', error);
    }
  }

  /**
   * Get user notification preferences
   */
  private async getUserPreferences(userId: string): Promise<NotificationPreferences> {
    try {
      const { data, error } = await supabase
        .from('notification_preferences')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error || !data) {
        return {
          userId,
          ...DEFAULT_NOTIFICATION_PREFERENCES,
        };
      }

      return data;
    } catch (error) {
      return {
        userId,
        ...DEFAULT_NOTIFICATION_PREFERENCES,
      };
    }
  }

  /**
   * Check if current time is in user's quiet hours
   */
  private async isInQuietHours(preferences: NotificationPreferences): Promise<boolean> {
    if (!preferences.quietHours?.enabled) return false;

    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const { start, end } = preferences.quietHours;
    
    // Handle overnight quiet hours (e.g., 22:00 to 08:00)
    if (start > end) {
      return currentTime >= start || currentTime <= end;
    }
    
    return currentTime >= start && currentTime <= end;
  }

  /**
   * Replace template variables in strings
   */
  private replaceTemplateVariables(template: string, data: Record<string, any>): string {
    return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return data[key]?.toString() || match;
    });
  }

  /**
   * Store delayed notification for quiet hours
   */
  private async storeDelayedNotification(
    type: MarketplaceNotificationType,
    userId: string,
    data: Record<string, any>
  ): Promise<void> {
    // Implementation depends on your delayed notification strategy
    // Could store in database and process with a cron job
  }

  /**
   * Update badge count
   */
  private async updateBadgeCount(): Promise<void> {
    try {
      await Notifications.setBadgeCountAsync(0);
    } catch (error) {
      console.error('Failed to update badge count:', error);
    }
  }

  /**
   * Track notification analytics
   */
  private async trackNotificationEvent(
    event: 'sent' | 'delivered' | 'received' | 'clicked' | 'dismissed',
    notificationId: string,
    data?: any
  ): Promise<void> {
    try {
      const payload: any = {
        notification_id: notificationId,
        event,
        timestamp: new Date().toISOString(),
        data,
      };
      if (data?.userId) payload.user_id = String(data.userId);
      if (data?.category) payload.category = String(data.category);

      await supabase
        .from('notification_analytics')
        .insert([payload]);
    } catch (error) {
      console.error('Failed to track notification event:', error);
    }
  }

  /**
   * Cancel scheduled notification
   */
  async cancelScheduledNotification(notificationId: string): Promise<boolean> {
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
      return true;
    } catch (error) {
      console.error('Failed to cancel notification:', error);
      return false;
    }
  }

  /**
   * Cancel all scheduled notifications
   */
  async cancelAllScheduledNotifications(): Promise<boolean> {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      return true;
    } catch (error) {
      console.error('Failed to cancel all notifications:', error);
      return false;
    }
  }

  /**
   * Get notification analytics
   */
  async getNotificationAnalytics(userId?: string): Promise<NotificationAnalytics | null> {
    try {
      // Narrow analytics by user if provided
      let query = supabase
        .from('notification_analytics')
        .select('event, category, user_id, data');

      if (userId) {
        query = query.eq('user_id', userId);
      }

      const { data, error } = await query;
      if (error) {
        console.error('getNotificationAnalytics query error:', error);
        return null;
      }

      const counts = {
        sent: 0,
        delivered: 0,
        received: 0,
        opened: 0,
        clicked: 0,
        dismissed: 0,
      };
      const byCategory: Record<string, { sent: number; opened: number; clicked: number }> = {};

      for (const row of data || []) {
        const e = String((row as any).event);
        const category = (row as any).category || (row?.data && (row as any).data.category) || 'unknown';
        counts[e as keyof typeof counts] = (counts[e as keyof typeof counts] || 0) + 1 as any;

        const cat = String(category);
        if (!byCategory[cat]) byCategory[cat] = { sent: 0, opened: 0, clicked: 0 };
        if (e === 'sent') byCategory[cat].sent++;
        if (e === 'clicked') {
          byCategory[cat].opened++;
          byCategory[cat].clicked++;
        }
        if (e === 'received') {
          // Treat received as delivered
          counts.delivered += 1;
        }
      }

      const sent = counts.sent;
      const clicked = counts.clicked;
      const opened = counts.opened + clicked; // consider clicks as opens
      const delivered = counts.delivered + counts.received; // normalize

      const clickThroughRate = sent > 0 ? Math.round((clicked / sent) * 1000) / 10 : 0;
      const conversionRate = sent > 0 ? Math.round((opened / sent) * 1000) / 10 : 0;

      // Map byCategory keys to NotificationCategory if possible; keep as-is otherwise
      const typedByCategory: NotificationAnalytics['byCategory'] = {} as any;
      for (const [k, v] of Object.entries(byCategory)) {
        (typedByCategory as any)[k] = v;
      }

      return {
        sent,
        delivered,
        opened,
        clicked,
        dismissed: counts.dismissed,
        clickThroughRate,
        conversionRate,
        byCategory: typedByCategory,
      };
    } catch (error) {
      console.error('Failed to get notification analytics:', error);
      return null;
    }
  }

  /**
   * Campaign analytics by campaignId (based on notification_analytics.data.campaignId)
   */
  async getCampaignAnalytics(campaignId: string): Promise<NotificationAnalytics | null> {
    try {
      const { data, error } = await supabase
        .from('notification_analytics')
        .select('event, category, data')
        .contains('data', { campaignId });
      if (error) return null;

      const counts: any = { sent: 0, delivered: 0, received: 0, opened: 0, clicked: 0, dismissed: 0 };
      const byCategory: Record<string, { sent: number; opened: number; clicked: number }> = {};
      for (const row of data || []) {
        const e = String((row as any).event);
        const category = (row as any).category || 'unknown';
        counts[e] = (counts[e] || 0) + 1;
        if (!byCategory[category]) byCategory[category] = { sent: 0, opened: 0, clicked: 0 };
        if (e === 'sent') byCategory[category].sent++;
        if (e === 'clicked') { byCategory[category].opened++; byCategory[category].clicked++; }
        if (e === 'received') counts.delivered += 1;
      }
      const sent = counts.sent;
      const clicked = counts.clicked;
      const opened = counts.opened + clicked;
      const delivered = counts.delivered + counts.received;
      const clickThroughRate = sent ? Math.round((clicked / sent) * 1000) / 10 : 0;
      const conversionRate = sent ? Math.round((opened / sent) * 1000) / 10 : 0;
      return { sent, delivered, opened, clicked, dismissed: counts.dismissed, clickThroughRate, conversionRate, byCategory: byCategory as any };
    } catch (e) {
      return null;
    }
  }

  /**
   * Send a marketing campaign to an audience without new schema
   */
  async sendMarketingCampaign(
    campaignId: string,
    audience: { role?: 'client' | 'provider'; userIds?: string[]; city?: string; verified_only?: boolean; minRating?: number; activeWithinDays?: number; },
    options?: { type?: MarketplaceNotificationType; data?: Record<string, any> }
  ): Promise<{ success: boolean; result: { campaignId: string; total: number; sent: number; failed: number; skipped: number } }> {
    try {
      let userIds: string[] = [];
      if (audience.userIds?.length) {
        userIds = audience.userIds;
      } else if (audience.role === 'provider') {
        // Filter provider_profiles
        let query = supabase
          .from('provider_profiles')
          .select('user_id, city, verification_status, rating');
        if (audience.city) query = query.eq('city', audience.city);
        if (audience.verified_only) query = query.eq('verification_status', 'approved');
        const { data: providers } = await query;
        let ids = (providers || []).map((p: any) => p.user_id).filter(Boolean);
        if (typeof audience.minRating === 'number') {
          ids = (providers || []).filter((p: any) => (p.rating || 0) >= audience.minRating!).map((p: any) => p.user_id);
        }
        userIds = ids;
      } else {
        // clients by role
        let query = supabase
          .from('users')
          .select('id, updated_at')
          .eq('role', 'client');
        if (audience.activeWithinDays && audience.activeWithinDays > 0) {
          const since = new Date(Date.now() - audience.activeWithinDays * 864e5).toISOString();
          query = query.gte('updated_at', since);
        }
        const { data: users } = await query;
        userIds = (users || []).map((u: any) => u.id);
      }

      const type = options?.type || 'promotional_offer';
      const payloadData = { ...(options?.data || {}), campaignId };

      const BATCH = 100;
      let sent = 0, failed = 0;
      for (let i = 0; i < userIds.length; i += BATCH) {
        const batch = userIds.slice(i, i + BATCH);
        const results = await Promise.all(batch.map(uid => this.sendMarketplaceNotification(type as any, uid, payloadData)));
        for (const r of results) {
          if (r.success) sent++; else failed++;
        }
      }

      return { success: true, result: { campaignId, total: userIds.length, sent, failed, skipped: 0 } };
    } catch (e: any) {
      return { success: false, result: { campaignId, total: 0, sent: 0, failed: 0, skipped: 0 } };
    }
  }

  /**
   * Send review reminders for completed bookings missing a review (last 3 days)
   */
  async sendReviewReminders(lookbackDays = 3): Promise<{ success: boolean; sent: number; failed: number }> {
    try {
      const since = new Date(Date.now() - lookbackDays * 864e5).toISOString();
      // Completed bookings in lookback window
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('id, client_id, provider_id, booking_date, status')
        .eq('status', 'completed')
        .gte('booking_date', since);
      if (error) throw error;
      const bookingIds = (bookings || []).map((b: any) => b.id);
      if (!bookingIds.length) return { success: true, sent: 0, failed: 0 };

      // Find those without a review
      const { data: existingReviews } = await supabase
        .from('reviews')
        .select('booking_id')
        .in('booking_id', bookingIds);
      const reviewedSet = new Set((existingReviews || []).map((r: any) => r.booking_id));
      const candidates = (bookings || []).filter((b: any) => !reviewedSet.has(b.id));

      let sent = 0, failed = 0;
      const BATCH = 100;
      for (let i = 0; i < candidates.length; i += BATCH) {
        const batch = candidates.slice(i, i + BATCH);
        const results = await Promise.all(batch.map(b => this.sendMarketplaceNotification('review_reminder' as any, b.client_id, { bookingId: b.id })));
        for (const r of results) { if (r.success) sent++; else failed++; }
      }
      return { success: true, sent, failed };
    } catch (e: any) {
      return { success: false, sent: 0, failed: 0 };
    }
  }

  /**
   * Wrapper for simple promotional campaign
   */
  async sendPromotionalNotifications(offerData: { promoId?: string; discount?: number; serviceName?: string; title?: string; description?: string }, audience?: { role?: 'client' | 'provider'; city?: string; verified_only?: boolean; minRating?: number }): Promise<{ success: boolean; sent: number; failed: number }> {
    const res = await this.sendMarketingCampaign(
      offerData.promoId || `promo_${Date.now()}`,
      { role: audience?.role, city: audience?.city, verified_only: audience?.verified_only, minRating: audience?.minRating },
      { type: 'promotional_offer', data: offerData as any }
    );
    return { success: res.success, sent: res.result.sent, failed: res.result.failed };
  }

  /**
   * Cleanup - remove listeners
   */
  cleanup(): void {
    if (this.notificationListener) {
      Notifications.removeNotificationSubscription(this.notificationListener);
    }
    if (this.responseListener) {
      Notifications.removeNotificationSubscription(this.responseListener);
    }
  }
}

// Export singleton instance
export const notificationService = NotificationService.getInstance();
