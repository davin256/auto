import { useState, useEffect, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { notificationService } from '@/src/services/notificationService';
import { useAuth } from '@/src/hooks/useAuth';
import {
  BaseNotification,
  ScheduledNotification,
  NotificationResult,
  MarketplaceNotificationType,
  MarketplaceNotification,
  NotificationPreferences,
} from '@/src/types/notifications';
import { supabase } from '@/src/services/supabase';

interface UseNotificationsReturn {
  // State
  initialized: boolean;
  permissionStatus: 'granted' | 'denied' | 'undetermined';
  notifications: MarketplaceNotification[];
  unreadCount: number;
  loading: boolean;
  
  // Core functions
  sendLocalNotification: (notification: BaseNotification) => Promise<NotificationResult>;
  scheduleNotification: (notification: ScheduledNotification) => Promise<NotificationResult>;
  sendMarketplaceNotification: (type: MarketplaceNotificationType, data?: Record<string, any>) => Promise<NotificationResult>;
  
  // Management
  markAsRead: (notificationId: string) => Promise<boolean>;
  markAllAsRead: () => Promise<boolean>;
  deleteNotification: (notificationId: string) => Promise<boolean>;
  clearAllNotifications: () => Promise<boolean>;
  
  // Preferences
  updatePreferences: (preferences: Partial<NotificationPreferences>) => Promise<boolean>;
  
  // Refresh
  refreshNotifications: () => Promise<void>;
}

export const useNotifications = (): UseNotificationsReturn => {
  const { user } = useAuth();
  const [initialized, setInitialized] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<'granted' | 'denied' | 'undetermined'>('undetermined');
  const [notifications, setNotifications] = useState<MarketplaceNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // Initialize notifications when user is available
  useEffect(() => {
    if (user?.id && !initialized) {
      initializeNotifications();
    }
  }, [user?.id, initialized]);

  // Listen for app state changes to refresh notifications
  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription?.remove();
  }, []);

  // Real-time subscription for new notifications
  useEffect(() => {
    if (!user?.id) return;

    // Create unique channel name with timestamp to prevent conflicts
    const channelName = `notifications:${user.id}:${Date.now()}`;
    console.log('🔔 useNotifications: Creating subscription channel:', channelName);
    
    const subscription = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          console.log('🔔 useNotifications: Received notification change:', payload);
          handleNotificationChange(payload);
        }
      )
      .subscribe();

    console.log('🔔 useNotifications: Subscription created successfully');

    return () => {
      console.log('🔔 useNotifications: Cleaning up subscription:', channelName);
      subscription.unsubscribe();
    };
  }, [user?.id]);

  const initializeNotifications = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      
      // Initialize the notification service
      const success = await notificationService.initialize(user.id);
      setInitialized(success);
      
      if (success) {
        setPermissionStatus('granted');
      } else {
        setPermissionStatus('denied');
      }

      // Load initial notifications
      await refreshNotifications();
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
      setPermissionStatus('denied');
    } finally {
      setLoading(false);
    }
  };

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active' && initialized) {
      refreshNotifications();
    }
  };

  const handleNotificationChange = (payload: any) => {
    const { eventType, new: newRecord, old: oldRecord } = payload;

    // Helper to map database record to TypeScript interface
    const mapDbRecord = (dbRecord: any): MarketplaceNotification => ({
      id: dbRecord.id,
      type: dbRecord.type,
      userId: dbRecord.user_id,
      title: dbRecord.title || 'Notification',
      body: dbRecord.message || dbRecord.body || '',
      data: dbRecord.data || {},
      relatedId: dbRecord.related_id,
      relatedType: dbRecord.related_type,
      actionUrl: dbRecord.action_url,
      readAt: dbRecord.read_at,
      createdAt: dbRecord.created_at || new Date().toISOString(),
    });

    switch (eventType) {
      case 'INSERT':
        if (newRecord) {
          const mappedRecord = mapDbRecord(newRecord);
          setNotifications(prev => [mappedRecord, ...prev]);
          if (!mappedRecord.readAt) {
            setUnreadCount(prev => prev + 1);
          }
        }
        break;
      case 'UPDATE':
        if (newRecord) {
          const mappedRecord = mapDbRecord(newRecord);
          setNotifications(prev =>
            prev.map(n => n.id === mappedRecord.id ? mappedRecord : n)
          );
          // Update unread count if read status changed
          const oldMapped = oldRecord ? mapDbRecord(oldRecord) : null;
          if (!oldMapped?.readAt && mappedRecord.readAt) {
            setUnreadCount(prev => Math.max(0, prev - 1));
          }
        }
        break;
      case 'DELETE':
        if (oldRecord) {
          const mappedRecord = mapDbRecord(oldRecord);
          setNotifications(prev => prev.filter(n => n.id !== mappedRecord.id));
          if (!mappedRecord.readAt) {
            setUnreadCount(prev => Math.max(0, prev - 1));
          }
        }
        break;
    }
  };

  const refreshNotifications = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('Failed to load notifications:', error);
        return;
      }

      // Map database fields to TypeScript interface
      const mappedNotifications: MarketplaceNotification[] = (data || []).map(dbNotification => ({
        id: dbNotification.id,
        type: dbNotification.type,
        userId: dbNotification.user_id,
        title: dbNotification.title || 'Notification', // Fallback if title is missing
        body: dbNotification.message || dbNotification.body || '',
        data: dbNotification.data || {},
        relatedId: dbNotification.related_id,
        relatedType: dbNotification.related_type,
        actionUrl: dbNotification.action_url,
        readAt: dbNotification.read_at,
        createdAt: dbNotification.created_at || new Date().toISOString(),
      }));

      setNotifications(mappedNotifications);
      setUnreadCount(mappedNotifications.filter(n => !n.readAt).length);
    } catch (error) {
      console.error('Error refreshing notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendLocalNotification = useCallback(
    async (notification: BaseNotification): Promise<NotificationResult> => {
      if (!initialized) {
        return {
          success: false,
          error: { message: 'Notifications not initialized' },
        };
      }

      return await notificationService.sendLocalNotification(notification);
    },
    [initialized]
  );

  const scheduleNotification = useCallback(
    async (notification: ScheduledNotification): Promise<NotificationResult> => {
      if (!initialized) {
        return {
          success: false,
          error: { message: 'Notifications not initialized' },
        };
      }

      return await notificationService.scheduleNotification(notification);
    },
    [initialized]
  );

  const sendMarketplaceNotification = useCallback(
    async (
      type: MarketplaceNotificationType, 
      data: Record<string, any> = {}
    ): Promise<NotificationResult> => {
      if (!initialized || !user?.id) {
        return {
          success: false,
          error: { message: 'Notifications not initialized or user not logged in' },
        };
      }

      return await notificationService.sendMarketplaceNotification(type, user.id, data);
    },
    [initialized, user?.id]
  );

  const markAsRead = async (notificationId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ read_at: new Date().toISOString() })
        .eq('id', notificationId)
        .eq('user_id', user?.id);

      return !error;
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
      return false;
    }
  };

  const markAllAsRead = async (): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('notifications')
        .update({ read_at: new Date().toISOString() })
        .eq('user_id', user?.id)
        .is('read_at', null);

      if (!error) {
        setUnreadCount(0);
      }

      return !error;
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
      return false;
    }
  };

  const deleteNotification = async (notificationId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('id', notificationId)
        .eq('user_id', user?.id);

      return !error;
    } catch (error) {
      console.error('Failed to delete notification:', error);
      return false;
    }
  };

  const clearAllNotifications = async (): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('notifications')
        .delete()
        .eq('user_id', user?.id);

      if (!error) {
        setNotifications([]);
        setUnreadCount(0);
      }

      return !error;
    } catch (error) {
      console.error('Failed to clear all notifications:', error);
      return false;
    }
  };

  const updatePreferences = async (
    preferences: Partial<NotificationPreferences>
  ): Promise<boolean> => {
    if (!user?.id) return false;

    try {
      const { error } = await supabase
        .from('notification_preferences')
        .upsert([{
          user_id: user.id,
          ...preferences,
          updated_at: new Date().toISOString(),
        }]);

      return !error;
    } catch (error) {
      console.error('Failed to update notification preferences:', error);
      return false;
    }
  };

  return {
    // State
    initialized,
    permissionStatus,
    notifications,
    unreadCount,
    loading,
    
    // Core functions
    sendLocalNotification,
    scheduleNotification,
    sendMarketplaceNotification,
    
    // Management
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
    
    // Preferences
    updatePreferences,
    
    // Refresh
    refreshNotifications,
  };
};

// Specialized hooks for different use cases
export const useBookingNotifications = () => {
  const notifications = useNotifications();

  const sendBookingConfirmation = (bookingData: {
    serviceName: string;
    date: string;
    time: string;
    bookingId: string;
  }) => {
    return notifications.sendMarketplaceNotification('booking_confirmed', bookingData);
  };

  const sendBookingReminder = (bookingData: {
    serviceName: string;
    timeUntil: string;
    bookingId: string;
  }) => {
    return notifications.sendMarketplaceNotification('booking_reminder', bookingData);
  };

  const sendBookingCancellation = (bookingData: {
    serviceName: string;
    date: string;
    bookingId: string;
  }) => {
    return notifications.sendMarketplaceNotification('booking_cancelled', bookingData);
  };

  return {
    ...notifications,
    sendBookingConfirmation,
    sendBookingReminder,
    sendBookingCancellation,
  };
};

export const useProviderNotifications = () => {
  const notifications = useNotifications();

  const sendNewBookingAlert = (bookingData: {
    serviceName: string;
    date: string;
    bookingId: string;
  }) => {
    return notifications.sendMarketplaceNotification('provider_new_booking', bookingData);
  };

  const sendPaymentReceived = (paymentData: {
    amount: number;
    serviceName: string;
  }) => {
    return notifications.sendMarketplaceNotification('provider_payment_received', paymentData);
  };

  const sendReviewReceived = (reviewData: {
    rating: number;
    serviceName: string;
  }) => {
    return notifications.sendMarketplaceNotification('provider_review_received', reviewData);
  };

  return {
    ...notifications,
    sendNewBookingAlert,
    sendPaymentReceived,
    sendReviewReceived,
  };
};

export const usePaymentNotifications = () => {
  const notifications = useNotifications();

  const sendPaymentSuccess = (paymentData: {
    amount: number;
    serviceName: string;
    paymentId: string;
  }) => {
    return notifications.sendMarketplaceNotification('payment_successful', paymentData);
  };

  const sendPaymentFailed = (paymentData: {
    amount: number;
    serviceName: string;
  }) => {
    return notifications.sendMarketplaceNotification('payment_failed', paymentData);
  };

  const sendSubscriptionExpiring = (subscriptionData: {
    planName: string;
    daysLeft: number;
  }) => {
    return notifications.sendMarketplaceNotification('provider_subscription_expiring', subscriptionData);
  };

  return {
    ...notifications,
    sendPaymentSuccess,
    sendPaymentFailed,
    sendSubscriptionExpiring,
  };
};