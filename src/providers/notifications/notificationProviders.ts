import { createFutureProvider, createComputedProvider, createStreamProvider, createStateProvider } from '../core';
import { authStateProvider, userRoleProvider } from '../auth/authProviders';
import { supabase } from '@/src/services/supabase';
import { notificationService } from '@/src/services/notificationService';
import type { MarketplaceNotification, NotificationCategory } from '@/src/types/notifications';

// Core notifications data provider
export const allNotificationsProvider = createFutureProvider(
  'notifications.all',
  async () => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      return [];
    }

    const { data, error } = await supabase
      .from('marketplace_notifications')
      .select('*')
      .eq('user_id', authState.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },
  {
    staleTime: 10 * 1000, // 10 seconds
    cacheTime: 2 * 60 * 1000, // 2 minutes
  }
);

// Real-time notification updates
export const notificationUpdatesProvider = createStreamProvider(
  'notifications.updates',
  () => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      return {
        async *[Symbol.asyncIterator]() {
          // Empty iterator for unauthenticated users
        }
      };
    }

    const channel = supabase
      .channel(`notifications_${authState.user.id}`)
      .on('postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'marketplace_notifications',
          filter: `user_id=eq.${authState.user.id}`
        },
        (payload) => {
          allNotificationsProvider.invalidate();
          return payload.new;
        }
      )
      .subscribe();

    return {
      async *[Symbol.asyncIterator]() {
        yield channel;
      }
    };
  }
);

// Unread notifications
export const unreadNotificationsProvider = createComputedProvider(
  'notifications.unread',
  [allNotificationsProvider],
  (notifications) => {
    return notifications.filter((notification: MarketplaceNotification) =>
      !notification.read_at
    );
  }
);

// Unread count
export const unreadCountProvider = createComputedProvider(
  'notifications.unreadCount',
  [unreadNotificationsProvider],
  (unreadNotifications) => unreadNotifications.length
);

// Filtered notifications by category
export const getNotificationsByCategory = (category: NotificationCategory) =>
  createComputedProvider(
    `notifications.category.${category}`,
    [allNotificationsProvider],
    (notifications) => {
      return notifications.filter((notification: MarketplaceNotification) =>
        getNotificationCategory(notification.type) === category
      );
    }
  );

// Category-specific providers
export const bookingNotificationsProvider = getNotificationsByCategory('booking_updates');
export const paymentNotificationsProvider = getNotificationsByCategory('payment_updates');
export const messageNotificationsProvider = getNotificationsByCategory('messages');
export const reviewNotificationsProvider = getNotificationsByCategory('reviews');
export const promotionNotificationsProvider = getNotificationsByCategory('promotions');
export const systemNotificationsProvider = getNotificationsByCategory('system_updates');

// Role-based notification filtering
export const roleBasedNotificationsProvider = createComputedProvider(
  'notifications.roleBased',
  [allNotificationsProvider, userRoleProvider],
  (notifications, userRole) => {
    // Filter notifications based on user role
    return notifications.filter((notification: MarketplaceNotification) => {
      const category = getNotificationCategory(notification.type);

      // Client-specific notifications
      if (userRole.isClient) {
        return [
          'booking_updates',
          'payment_updates',
          'messages',
          'reviews',
          'promotions',
          'system_updates'
        ].includes(category);
      }

      // Provider-specific notifications
      if (userRole.isProvider) {
        return [
          'booking_updates',
          'payment_updates',
          'provider_updates',
          'messages',
          'reviews',
          'system_updates'
        ].includes(category);
      }

      return true; // Show all for unknown roles
    });
  }
);

// Notification actions provider
export const notificationActionsProvider = createStateProvider('notifications.actions', {
  markAsRead: async (notificationId: string) => {
    const { error } = await supabase
      .from('marketplace_notifications')
      .update({ read_at: new Date().toISOString() })
      .eq('id', notificationId);

    if (error) throw error;

    allNotificationsProvider.invalidate();
    return { success: true };
  },

  markAllAsRead: async () => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('marketplace_notifications')
      .update({ read_at: new Date().toISOString() })
      .eq('user_id', authState.user.id)
      .is('read_at', null);

    if (error) throw error;

    allNotificationsProvider.invalidate();
    return { success: true };
  },

  deleteNotification: async (notificationId: string) => {
    const { error } = await supabase
      .from('marketplace_notifications')
      .delete()
      .eq('id', notificationId);

    if (error) throw error;

    allNotificationsProvider.invalidate();
    return { success: true };
  },

  clearAllNotifications: async () => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('marketplace_notifications')
      .delete()
      .eq('user_id', authState.user.id);

    if (error) throw error;

    allNotificationsProvider.invalidate();
    return { success: true };
  },

  sendNotification: async (
    userId: string,
    type: string,
    title: string,
    body: string,
    data?: any
  ) => {
    const result = await notificationService.sendMarketplaceNotification(
      userId,
      type,
      title,
      body,
      data
    );

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to send notification');
    }

    return result;
  },

  scheduleNotification: async (
    notification: any,
    triggerDate: Date
  ) => {
    const result = await notificationService.scheduleNotification(
      notification,
      triggerDate
    );

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to schedule notification');
    }

    return result;
  },
});

// Helper function to categorize notifications
function getNotificationCategory(type: string): NotificationCategory {
  const categoryMap: Record<string, NotificationCategory> = {
    // Booking
    'booking_confirmed': 'booking_updates',
    'booking_cancelled': 'booking_updates',
    'booking_completed': 'booking_updates',
    'booking_reminder': 'booking_updates',
    'booking_payment_due': 'booking_updates',
    'booking_rescheduled': 'booking_updates',

    // Provider
    'provider_application_approved': 'provider_updates',
    'provider_application_rejected': 'provider_updates',
    'provider_subscription_expiring': 'provider_updates',
    'provider_new_booking': 'booking_updates',
    'provider_payment_received': 'payment_updates',
    'provider_review_received': 'reviews',

    // Payment
    'payment_successful': 'payment_updates',
    'payment_failed': 'payment_updates',
    'payment_refunded': 'payment_updates',
    'subscription_renewed': 'payment_updates',
    'subscription_cancelled': 'payment_updates',

    // Social/Reviews
    'review_reminder': 'reviews',
    'review_reply': 'reviews',
    'new_message': 'messages',

    // Marketing
    'promotional_offer': 'promotions',
    'seasonal_promotion': 'promotions',
    'loyalty_reward': 'promotions',

    // System
    'maintenance_notice': 'system_updates',
    'feature_announcement': 'system_updates',
    'security_alert': 'system_updates',
  };

  return categoryMap[type] || 'system_updates';
}