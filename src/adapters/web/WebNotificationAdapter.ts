import { 
  INotificationAdapter, 
  NotificationPayload, 
  ScheduledNotificationPayload,
  NotificationToken,
  NotificationResult,
  BatchNotificationResult 
} from '../interfaces/INotificationAdapter';

export class WebNotificationAdapter implements INotificationAdapter {
  private swRegistration: ServiceWorkerRegistration | null = null;
  private scheduledNotifications: Map<string, ScheduledNotificationPayload> = new Map();

  isSupported(): boolean {
    return typeof window !== 'undefined' && 
           'Notification' in window && 
           'serviceWorker' in navigator;
  }

  async initialize(config?: any): Promise<boolean> {
    if (!this.isSupported()) {
      console.warn('Web notifications not supported in this environment');
      return false;
    }

    try {
      // Register service worker for push notifications
      if ('serviceWorker' in navigator) {
        this.swRegistration = await navigator.serviceWorker.register(
          config?.serviceWorkerPath || '/sw.js'
        );
        console.log('Service Worker registered successfully');
      }

      return true;
    } catch (error: unknown) {
      console.error('Failed to initialize web notifications:', error);
      return false;
    }
  }

  async requestPermissions(): Promise<boolean> {
    if (!this.isSupported()) return false;

    try {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (error: unknown) {
      console.error('Failed to request notification permissions:', error);
      return false;
    }
  }

  async areNotificationsEnabled(): Promise<boolean> {
    if (!this.isSupported()) return false;
    return Notification.permission === 'granted';
  }

  async registerForPushNotifications(): Promise<NotificationToken | null> {
    if (!this.swRegistration || !await this.areNotificationsEnabled()) {
      return null;
    }

    try {
      const subscription = await this.swRegistration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlB64ToUint8Array(
          process.env.EXPO_PUBLIC_WEB_PUSH_PUBLIC_KEY || ''
        )
      });

      return {
        token: JSON.stringify(subscription),
        platform: 'web'
      };
    } catch (error: unknown) {
      console.error('Failed to get push subscription:', error);
      return null;
    }
  }

  async sendNotification(payload: NotificationPayload): Promise<NotificationResult> {
    if (!await this.areNotificationsEnabled()) {
      return {
        success: false,
        error: { message: 'Notifications not enabled' }
      };
    }

    try {
      const notification = new Notification(payload.title, {
        body: payload.message,
        data: payload.data,
        silent: !payload.sound,
        tag: payload.category,
        requireInteraction: payload.priority === 'high'
      });

      return {
        success: true,
        notificationId: `web-${Date.now()}`
      };
    } catch (error: unknown) {
      return {
        success: false,
        error: { message: error instanceof Error ? error.message : 'Failed to send notification' }
      };
    }
  }

  async sendBatchNotifications(tokens: string[], payload: NotificationPayload): Promise<BatchNotificationResult> {
    // For web, we can't send to multiple tokens directly
    // This would typically be handled by a backend service
    console.warn('Batch notifications for web require server-side implementation');
    
    return {
      success: false,
      results: [],
      successCount: 0,
      errorCount: tokens.length
    };
  }

  async scheduleNotification(payload: ScheduledNotificationPayload): Promise<NotificationResult> {
    const identifier = payload.identifier || `scheduled-${Date.now()}`;
    const delay = payload.scheduleAt.getTime() - Date.now();

    if (delay <= 0) {
      return this.sendNotification(payload);
    }

    // Store scheduled notification
    this.scheduledNotifications.set(identifier, payload);

    // Schedule using setTimeout (note: this won't persist across page reloads)
    setTimeout(() => {
      if (this.scheduledNotifications.has(identifier)) {
        this.sendNotification(payload);
        this.scheduledNotifications.delete(identifier);
      }
    }, delay);

    return {
      success: true,
      notificationId: identifier
    };
  }

  async cancelScheduledNotification(identifier: string): Promise<boolean> {
    return this.scheduledNotifications.delete(identifier);
  }

  async getPendingNotifications(): Promise<ScheduledNotificationPayload[]> {
    return Array.from(this.scheduledNotifications.values());
  }

  async clearAllNotifications(): Promise<void> {
    // Clear browser notifications (if supported)
    if ('serviceWorker' in navigator && this.swRegistration) {
      const notifications = await this.swRegistration.getNotifications();
      notifications.forEach(notification => notification.close());
    }
  }

  async setBadgeCount(count: number): Promise<void> {
    // Web doesn't support badge counts in the same way as mobile
    // Could be implemented using favicon updates or title updates
    if (count > 0) {
      document.title = `(${count}) ${document.title.replace(/^\(\d+\) /, '')}`;
    } else {
      document.title = document.title.replace(/^\(\d+\) /, '');
    }
  }

  setupNotificationListeners(
    onReceived?: (notification: any) => void,
    onOpened?: (response: any) => void
  ): void {
    if (!this.isSupported()) return;

    // Listen for notification clicks
    if (onOpened && 'serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data.type === 'NOTIFICATION_CLICK') {
          onOpened(event.data.notification);
        }
      });
    }

    // Listen for notifications received while page is active
    if (onReceived) {
      // Web notifications don't have a direct "received" event when page is active
      // This would typically be handled by service worker
    }
  }

  removeNotificationListeners(): void {
    // Remove listeners if they were added
    // For web, this is more complex as we'd need to track the specific listeners
  }

  // Helper methods
  private urlB64ToUint8Array(base64String: string): Uint8Array {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }
}
