import { 
  INotificationAdapter, 
  NotificationPayload, 
  ScheduledNotificationPayload,
  NotificationToken,
  NotificationPreferences 
} from '@/src/adapters/interfaces/INotificationAdapter';
import { ApiResponse } from '@/src/types/models';
import { supabase } from '@/src/services/supabase';

/**
 * Platform-agnostic Notification Service using dependency injection
 * This service can work with any UI framework by injecting the appropriate adapter
 */
export class EnhancedNotificationService {
  private adapter: INotificationAdapter;
  private isInitialized = false;
  
  constructor(adapter: INotificationAdapter) {
    this.adapter = adapter;
  }

  /**
   * Initialize the notification service
   */
  async initialize(userId?: string, config?: any): Promise<ApiResponse<{ token?: string }>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Notifications not supported on current platform'
        };
      }

      const initialized = await this.adapter.initialize(config);
      if (!initialized) {
        return {
          success: false,
          error: 'Failed to initialize notification system'
        };
      }

      this.isInitialized = true;

      // Get push token if user is provided
      let token: string | undefined;
      if (userId) {
        const tokenResult = await this.registerForPushNotifications(userId);
        if (tokenResult.success && tokenResult.data) {
          token = tokenResult.data.token;
        }
      }

      return {
        success: true,
        data: { token },
        message: 'Notification service initialized'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Initialization failed: ${error.message}`
      };
    }
  }

  /**
   * Register for push notifications
   */
  async registerForPushNotifications(userId: string): Promise<ApiResponse<{ token: string; platform: string }>> {
    try {
      if (!this.isInitialized) {
        const initResult = await this.initialize();
        if (!initResult.success) {
          const msg = typeof initResult.error === 'string' ? initResult.error : initResult.error?.message || 'Initialization failed';
          return { success: false, error: msg };
        }
      }

      // Request permissions first
      const hasPermission = await this.adapter.requestPermissions();
      if (!hasPermission) {
        return {
          success: false,
          error: 'Notification permissions denied'
        };
      }

      // Get push token
      const tokenInfo = await this.adapter.registerForPushNotifications();
      if (!tokenInfo) {
        return {
          success: false,
          error: 'Failed to obtain push notification token'
        };
      }

      // Save token to database
      await this.saveTokenToDatabase(tokenInfo.token, userId, tokenInfo.platform);

      return {
        success: true,
        data: tokenInfo,
        message: 'Push notifications registered successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Registration failed: ${error.message}`
      };
    }
  }

  /**
   * Send a notification
   */
  async sendNotification(payload: NotificationPayload): Promise<ApiResponse<{ notificationId?: string }>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Notifications not supported on current platform'
        };
      }

      const result = await this.adapter.sendNotification(payload);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error?.message || 'Failed to send notification'
        };
      }

      return {
        success: true,
        data: { notificationId: result.notificationId },
        message: 'Notification sent successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Send failed: ${error.message}`
      };
    }
  }

  /**
   * Schedule a notification
   */
  async scheduleNotification(payload: ScheduledNotificationPayload): Promise<ApiResponse<{ notificationId?: string }>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Notifications not supported on current platform'
        };
      }

      const result = await this.adapter.scheduleNotification(payload);
      
      if (!result.success) {
        return {
          success: false,
          error: result.error?.message || 'Failed to schedule notification'
        };
      }

      return {
        success: true,
        data: { notificationId: result.notificationId },
        message: 'Notification scheduled successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Schedule failed: ${error.message}`
      };
    }
  }

  /**
   * Cancel a scheduled notification
   */
  async cancelScheduledNotification(identifier: string): Promise<ApiResponse<void>> {
    try {
      const success = await this.adapter.cancelScheduledNotification(identifier);
      
      return {
        success,
        message: success ? 'Notification cancelled' : 'Failed to cancel notification'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Cancel failed: ${error.message}`
      };
    }
  }

  /**
   * Get pending notifications
   */
  async getPendingNotifications(): Promise<ApiResponse<ScheduledNotificationPayload[]>> {
    try {
      const notifications = await this.adapter.getPendingNotifications();
      
      return {
        success: true,
        data: notifications
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to get pending notifications: ${error.message}`
      };
    }
  }

  /**
   * Clear all notifications
   */
  async clearAllNotifications(): Promise<ApiResponse<void>> {
    try {
      await this.adapter.clearAllNotifications();
      
      return {
        success: true,
        message: 'All notifications cleared'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Clear failed: ${error.message}`
      };
    }
  }

  /**
   * Set badge count
   */
  async setBadgeCount(count: number): Promise<ApiResponse<void>> {
    try {
      await this.adapter.setBadgeCount(count);
      
      return {
        success: true,
        message: `Badge count set to ${count}`
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to set badge count: ${error.message}`
      };
    }
  }

  /**
   * Check if notifications are enabled
   */
  async areNotificationsEnabled(): Promise<ApiResponse<{ enabled: boolean }>> {
    try {
      const enabled = await this.adapter.areNotificationsEnabled();
      
      return {
        success: true,
        data: { enabled }
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to check notification status: ${error.message}`
      };
    }
  }

  /**
   * Setup notification listeners
   */
  setupNotificationListeners(
    onReceived?: (notification: any) => void,
    onOpened?: (response: any) => void
  ): void {
    if (this.adapter.isSupported()) {
      this.adapter.setupNotificationListeners(onReceived, onOpened);
    }
  }

  /**
   * Remove notification listeners
   */
  removeNotificationListeners(): void {
    if (this.adapter.isSupported()) {
      this.adapter.removeNotificationListeners();
    }
  }

  /**
   * Send notification to specific user
   */
  async sendNotificationToUser(
    userId: string, 
    payload: NotificationPayload
  ): Promise<ApiResponse<{ sent: boolean }>> {
    try {
      // Get user's push tokens from database
      const { data: tokens, error } = await supabase
        .from('push_tokens')
        .select('token, platform')
        .eq('user_id', userId)
        .eq('active', true);

      if (error || !tokens || tokens.length === 0) {
        return {
          success: false,
          error: 'No active push tokens found for user'
        };
      }

      // Send to all user's devices
      const tokenStrings = tokens.map(t => t.token);
      const result = await this.adapter.sendBatchNotifications(tokenStrings, payload);

      return {
        success: result.success,
        data: { sent: result.successCount > 0 },
        message: `Sent to ${result.successCount}/${tokenStrings.length} devices`
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to send notification to user: ${error.message}`
      };
    }
  }

  /**
   * Check if notifications are supported
   */
  isSupported(): boolean {
    return this.adapter.isSupported();
  }

  /**
   * Get the current adapter
   */
  getAdapter(): INotificationAdapter {
    return this.adapter;
  }

  /**
   * Switch to a different adapter
   */
  switchAdapter(newAdapter: INotificationAdapter): void {
    this.adapter = newAdapter;
    this.isInitialized = false;
  }

  // Private methods
  private async saveTokenToDatabase(token: string, userId: string, platform: string): Promise<void> {
    try {
      await supabase
        .from('push_tokens')
        .upsert({
          user_id: userId,
          token,
          platform,
          active: true,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,token'
        });
    } catch (error: any) {
      console.error('Failed to save push token to database:', error);
      // Don't throw - this shouldn't block the main flow
    }
  }
}
