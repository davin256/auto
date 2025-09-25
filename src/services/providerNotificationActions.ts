import { router } from 'expo-router';
import { MarketplaceNotification } from '@/src/types/notifications';

/**
 * Service to handle provider-specific notification actions
 */
export class ProviderNotificationActions {
  /**
   * Handle notification action based on type and data
   */
  static handleNotificationAction(notification: MarketplaceNotification): void {
    const { type, data, actionUrl, relatedId } = notification;

    try {
      switch (type) {
        case 'provider_new_booking':
          this.handleNewBooking(relatedId, data);
          break;

        case 'provider_payment_received':
          this.handlePaymentReceived(relatedId, data);
          break;

        case 'provider_review_received':
          this.handleReviewReceived(relatedId, data);
          break;

        case 'provider_subscription_expiring':
          this.handleSubscriptionExpiring();
          break;

        case 'booking_confirmed':
        case 'booking_cancelled':
        case 'booking_completed':
        case 'booking_rescheduled':
          this.handleBookingUpdate(relatedId, data);
          break;

        case 'new_message':
          this.handleNewMessage(relatedId, data);
          break;

        default:
          // Use actionUrl if provided, otherwise go to notifications
          if (actionUrl) {
            this.navigateToUrl(actionUrl);
          } else {
            router.push('/(tabs)/notifications-screen');
          }
          break;
      }
    } catch (error) {
      console.error('Error handling notification action:', error);
      // Fallback navigation
      router.push('/(tabs)/notifications-screen');
    }
  }

  /**
   * Handle new booking notification
   */
  private static handleNewBooking(bookingId?: string, data?: any): void {
    if (bookingId) {
      router.push(`/(provider)/bookings?highlight=${bookingId}` as any);
    } else {
      router.push('/(provider)/bookings' as any);
    }
  }

  /**
   * Handle payment received notification
   */
  private static handlePaymentReceived(paymentId?: string, data?: any): void {
    router.push('/(tabs)/earnings' as any);
  }

  /**
   * Handle review received notification
   */
  private static handleReviewReceived(reviewId?: string, data?: any): void {
    if (reviewId) {
      router.push(`/(provider)/profile?section=reviews&highlight=${reviewId}` as any);
    } else {
      router.push('/(provider)/profile?section=reviews' as any);
    }
  }

  /**
   * Handle subscription expiring notification
   */
  private static handleSubscriptionExpiring(): void {
    router.push('/provider/upgrade' as any);
  }

  /**
   * Handle booking update notification
   */
  private static handleBookingUpdate(bookingId?: string, data?: any): void {
    if (bookingId) {
      router.push(`/(provider)/bookings?highlight=${bookingId}` as any);
    } else {
      router.push('/(provider)/bookings' as any);
    }
  }

  /**
   * Handle new message notification
   */
  private static handleNewMessage(conversationId?: string, data?: any): void {
    if (conversationId) {
      router.push(`/conversation/${conversationId}` as any);
    } else {
      router.push('/conversation' as any);
    }
  }

  /**
   * Navigate to a specific URL
   */
  private static navigateToUrl(url: string): void {
    if (url.startsWith('http')) {
      // External URL - for now just log it
      console.log('External URL navigation:', url);
      return;
    }

    // Internal navigation
    try {
      if (url.startsWith('/')) {
        router.push(url as any);
      } else {
        router.push(`/${url}` as any);
      }
    } catch (error) {
      console.error('Navigation error:', error);
      router.push('/(tabs)/notifications-screen');
    }
  }

  /**
   * Get appropriate action text for notification type
   */
  static getActionText(type: string): string {
    const actionMap: Record<string, string> = {
      'provider_new_booking': 'View Booking',
      'provider_payment_received': 'View Earnings',
      'provider_review_received': 'View Review',
      'provider_subscription_expiring': 'Upgrade Plan',
      'booking_confirmed': 'View Booking',
      'booking_cancelled': 'View Booking',
      'booking_completed': 'View Booking',
      'booking_rescheduled': 'View Booking',
      'new_message': 'View Message',
      'payment_successful': 'View Payment',
      'payment_failed': 'View Payment',
    };

    return actionMap[type] || 'View';
  }

  /**
   * Check if notification type should have an action button
   */
  static shouldShowAction(type: string): boolean {
    const typesWithActions = [
      'provider_new_booking',
      'provider_payment_received',
      'provider_review_received',
      'provider_subscription_expiring',
      'booking_confirmed',
      'booking_cancelled',
      'booking_completed',
      'booking_rescheduled',
      'new_message',
      'payment_successful',
      'payment_failed',
    ];

    return typesWithActions.includes(type);
  }
}