import { ISubscriptionNotificationService } from '@/src/interfaces/ISubscriptionService';
import { ApiResponse } from '@/src/types/models';
import {
  ProviderSubscription,
  PaymentTransaction,
  SubscriptionInvoice
} from '@/src/types/subscription';
import { supabase } from '@/src/services/supabase';

export class SubscriptionNotificationService implements ISubscriptionNotificationService {
  
  async sendSubscriptionWelcome(subscription: ProviderSubscription): Promise<ApiResponse<void>> {
    try {
      const planName = subscription.plan?.name || 'Premium Plan';
      
      await this.createNotification({
        userId: subscription.provider_id,
        type: 'subscription',
        title: '🎉 Welcome to Premium!',
        message: `Your ${planName} subscription is now active. Enjoy all premium features!`,
        actionUrl: '/provider/subscription',
        actionText: 'View Subscription',
        priority: 'normal'
      });

      return {
        success: true,
        data: undefined,
        message: 'Welcome notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendPaymentSuccessful(transaction: PaymentTransaction): Promise<ApiResponse<void>> {
    try {
      await this.createNotification({
        userId: transaction.subscription?.provider_id || '',
        type: 'payment',
        title: '✅ Payment Successful',
        message: `Your payment of ${transaction.currency} ${transaction.amount.toLocaleString()} has been processed successfully.`,
        actionUrl: '/provider/billing',
        actionText: 'View Receipt',
        priority: 'normal',
        metadata: {
          transaction_id: transaction.id,
          amount: transaction.amount,
          currency: transaction.currency
        }
      });

      return {
        success: true,
        data: undefined,
        message: 'Payment success notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendPaymentFailed(transaction: PaymentTransaction): Promise<ApiResponse<void>> {
    try {
      await this.createNotification({
        userId: transaction.subscription?.provider_id || '',
        type: 'payment',
        title: '❌ Payment Failed',
        message: `Your payment of ${transaction.currency} ${transaction.amount.toLocaleString()} could not be processed. ${transaction.failure_reason || 'Please try again or update your payment method.'}`,
        actionUrl: '/provider/billing',
        actionText: 'Update Payment Method',
        priority: 'high',
        metadata: {
          transaction_id: transaction.id,
          failure_reason: transaction.failure_reason,
          failure_code: transaction.failure_code
        }
      });

      // Also send push notification for failed payments
      await this.sendPushNotification(
        transaction.subscription?.provider_id || '',
        'Payment Failed',
        `Your subscription payment failed. Please update your payment method.`
      );

      return {
        success: true,
        data: undefined,
        message: 'Payment failure notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendInvoiceGenerated(invoice: SubscriptionInvoice): Promise<ApiResponse<void>> {
    try {
      await this.createNotification({
        userId: invoice.subscription?.provider_id || '',
        type: 'subscription',
        title: '📄 New Invoice Generated',
        message: `Invoice ${invoice.invoice_number} for ${invoice.currency} ${invoice.total_amount.toLocaleString()} is ready. Due date: ${new Date(invoice.due_date).toLocaleDateString()}.`,
        actionUrl: `/provider/invoices/${invoice.id}`,
        actionText: 'View Invoice',
        priority: 'normal',
        metadata: {
          invoice_id: invoice.id,
          invoice_number: invoice.invoice_number,
          amount: invoice.total_amount,
          due_date: invoice.due_date
        }
      });

      return {
        success: true,
        data: undefined,
        message: 'Invoice notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendSubscriptionExpiring(subscription: ProviderSubscription, daysUntilExpiry: number): Promise<ApiResponse<void>> {
    try {
      const planName = subscription.plan?.name || 'Premium Plan';
      const urgencyEmoji = daysUntilExpiry <= 3 ? '🚨' : '⏰';
      const priority = daysUntilExpiry <= 3 ? 'urgent' : 'high';

      await this.createNotification({
        userId: subscription.provider_id,
        type: 'subscription',
        title: `${urgencyEmoji} Subscription Expiring Soon`,
        message: `Your ${planName} subscription expires in ${daysUntilExpiry} day${daysUntilExpiry > 1 ? 's' : ''}. Renew now to continue enjoying premium features.`,
        actionUrl: '/provider/subscription',
        actionText: 'Renew Subscription',
        priority,
        expiresAt: subscription.current_period_end,
        metadata: {
          subscription_id: subscription.id,
          days_until_expiry: daysUntilExpiry,
          plan_name: planName
        }
      });

      // Send push notification for urgent cases
      if (daysUntilExpiry <= 3) {
        await this.sendPushNotification(
          subscription.provider_id,
          'Subscription Expiring Soon!',
          `Your ${planName} expires in ${daysUntilExpiry} day${daysUntilExpiry > 1 ? 's' : ''}. Renew now!`
        );
      }

      return {
        success: true,
        data: undefined,
        message: 'Expiration reminder sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendSubscriptionExpired(subscription: ProviderSubscription): Promise<ApiResponse<void>> {
    try {
      const planName = subscription.plan?.name || 'Premium Plan';

      await this.createNotification({
        userId: subscription.provider_id,
        type: 'subscription',
        title: '🔒 Subscription Expired',
        message: `Your ${planName} subscription has expired. Renew now to restore access to premium features.`,
        actionUrl: '/provider/subscription',
        actionText: 'Renew Now',
        priority: 'urgent',
        metadata: {
          subscription_id: subscription.id,
          expired_at: subscription.current_period_end,
          plan_name: planName
        }
      });

      // Always send push notification for expired subscriptions
      await this.sendPushNotification(
        subscription.provider_id,
        'Subscription Expired',
        `Your ${planName} has expired. Renew to continue using premium features.`
      );

      return {
        success: true,
        data: undefined,
        message: 'Expiration notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendSubscriptionCancelled(subscription: ProviderSubscription): Promise<ApiResponse<void>> {
    try {
      const planName = subscription.plan?.name || 'Premium Plan';
      const endDate = new Date(subscription.current_period_end).toLocaleDateString();

      await this.createNotification({
        userId: subscription.provider_id,
        type: 'subscription',
        title: '🚫 Subscription Cancelled',
        message: `Your ${planName} subscription has been cancelled. You'll continue to have access until ${endDate}.`,
        actionUrl: '/provider/subscription',
        actionText: 'Reactivate',
        priority: 'high',
        metadata: {
          subscription_id: subscription.id,
          cancelled_at: subscription.cancelled_at,
          access_until: subscription.current_period_end,
          cancellation_reason: subscription.cancellation_reason
        }
      });

      return {
        success: true,
        data: undefined,
        message: 'Cancellation notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendTrialExpiring(subscription: ProviderSubscription, daysUntilExpiry: number): Promise<ApiResponse<void>> {
    try {
      const planName = subscription.plan?.name || 'Premium Plan';

      await this.createNotification({
        userId: subscription.provider_id,
        type: 'subscription',
        title: '⏳ Trial Ending Soon',
        message: `Your ${planName} trial ends in ${daysUntilExpiry} day${daysUntilExpiry > 1 ? 's' : ''}. Subscribe now to continue using premium features.`,
        actionUrl: '/provider/subscription',
        actionText: 'Subscribe Now',
        priority: 'high',
        metadata: {
          subscription_id: subscription.id,
          trial_end: subscription.trial_end,
          days_until_expiry: daysUntilExpiry,
          plan_name: planName
        }
      });

      return {
        success: true,
        data: undefined,
        message: 'Trial expiration reminder sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async sendTrialExpired(subscription: ProviderSubscription): Promise<ApiResponse<void>> {
    try {
      const planName = subscription.plan?.name || 'Premium Plan';

      await this.createNotification({
        userId: subscription.provider_id,
        type: 'subscription',
        title: '🔒 Trial Expired',
        message: `Your ${planName} trial has ended. Subscribe now to continue accessing premium features.`,
        actionUrl: '/provider/subscription',
        actionText: 'Subscribe Now',
        priority: 'urgent',
        metadata: {
          subscription_id: subscription.id,
          trial_ended: subscription.trial_end,
          plan_name: planName
        }
      });

      await this.sendPushNotification(
        subscription.provider_id,
        'Trial Expired',
        `Your ${planName} trial has ended. Subscribe to continue!`
      );

      return {
        success: true,
        data: undefined,
        message: 'Trial expiration notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  // Batch Notifications
  async sendPaymentReminders(): Promise<ApiResponse<number>> {
    try {
      // Get subscriptions with upcoming payments (next 3 days)
      const threeDaysFromNow = new Date();
      threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

      const { data: subscriptions, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .eq('status', 'active')
        .eq('auto_renew', true)
        .lte('next_billing_date', threeDaysFromNow.toISOString())
        .gte('next_billing_date', new Date().toISOString());

      if (error) throw error;

      let sent = 0;
      for (const subscription of subscriptions || []) {
        const daysUntil = Math.ceil(
          (new Date(subscription.next_billing_date).getTime() - new Date().getTime()) 
          / (1000 * 60 * 60 * 24)
        );

        await this.createNotification({
          userId: subscription.provider_id,
          type: 'payment',
          title: '💳 Upcoming Payment',
          message: `Your ${subscription.plan?.name || 'Premium'} subscription will renew in ${daysUntil} day${daysUntil > 1 ? 's' : ''}.`,
          actionUrl: '/provider/billing',
          actionText: 'View Billing',
          priority: 'normal'
        });
        
        sent++;
      }

      return {
        success: true,
        data: sent,
        message: `Sent ${sent} payment reminders`
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: 0
      };
    }
  }

  async sendExpirationReminders(): Promise<ApiResponse<number>> {
    try {
      // Get subscriptions expiring in next 7 days
      const sevenDaysFromNow = new Date();
      sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

      const { data: subscriptions, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .in('status', ['active', 'past_due'])
        .lte('current_period_end', sevenDaysFromNow.toISOString())
        .gte('current_period_end', new Date().toISOString());

      if (error) throw error;

      let sent = 0;
      for (const subscription of subscriptions || []) {
        const daysUntil = Math.ceil(
          (new Date(subscription.current_period_end).getTime() - new Date().getTime()) 
          / (1000 * 60 * 60 * 24)
        );

        await this.sendSubscriptionExpiring(subscription, daysUntil);
        sent++;
      }

      return {
        success: true,
        data: sent,
        message: `Sent ${sent} expiration reminders`
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: 0
      };
    }
  }

  async sendTrialReminders(): Promise<ApiResponse<number>> {
    try {
      // Get trials expiring in next 3 days
      const threeDaysFromNow = new Date();
      threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

      const { data: subscriptions, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .eq('status', 'active')
        .not('trial_end', 'is', null)
        .lte('trial_end', threeDaysFromNow.toISOString())
        .gte('trial_end', new Date().toISOString());

      if (error) throw error;

      let sent = 0;
      for (const subscription of subscriptions || []) {
        const daysUntil = Math.ceil(
          (new Date(subscription.trial_end!).getTime() - new Date().getTime()) 
          / (1000 * 60 * 60 * 24)
        );

        await this.sendTrialExpiring(subscription, daysUntil);
        sent++;
      }

      return {
        success: true,
        data: sent,
        message: `Sent ${sent} trial reminders`
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: 0
      };
    }
  }

  // Private helper methods
  private async createNotification(notificationData: {
    userId: string;
    type: string;
    title: string;
    message: string;
    actionUrl?: string;
    actionText?: string;
    priority?: 'low' | 'normal' | 'high' | 'urgent';
    expiresAt?: string;
    metadata?: any;
  }): Promise<void> {
    const { error } = await supabase
      .from('notifications')
      .insert({
        user_id: notificationData.userId,
        type: notificationData.type,
        message: notificationData.message,
        related_id: null, // Could be subscription_id or transaction_id
        read: false,
        created_at: new Date().toISOString(),
        // Extended fields for subscription notifications
        title: notificationData.title,
        action_url: notificationData.actionUrl,
        action_text: notificationData.actionText,
        priority: notificationData.priority || 'normal',
        expires_at: notificationData.expiresAt,
        metadata: notificationData.metadata || {}
      });

    if (error) {
      console.error('Failed to create notification:', error);
      throw error;
    }
  }

  private async sendPushNotification(userId: string, title: string, body: string): Promise<void> {
    try {
      // Get user's push tokens
      const { data: pushTokens, error } = await supabase
        .from('push_tokens')
        .select('token')
        .eq('user_id', userId)
        .eq('active', true);

      if (error || !pushTokens?.length) return;

      // Use Expo push notification service
      const { Expo } = require('expo-server-sdk');
      const expo = new Expo();

      const messages = pushTokens
        .filter(tokenData => Expo.isExpoPushToken(tokenData.token))
        .map(tokenData => ({
          to: tokenData.token,
          sound: 'default' as const,
          title,
          body,
          data: { type: 'subscription' },
          categoryId: 'subscription'
        }));

      if (messages.length > 0) {
        await expo.sendPushNotificationsAsync(messages);
      }
    } catch (error) {
      console.error('Push notification failed:', error);
      // Don't throw error - push notifications are not critical
    }
  }
}
