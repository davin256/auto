import { supabase } from '@/src/services/supabase';
import { SubscriptionService } from './SubscriptionService';
import { FlutterwaveService } from './FlutterwaveService';
import { SubscriptionNotificationService } from './SubscriptionNotificationService';
import {
  ProviderSubscription,
  PaymentTransaction,
  SubscriptionStatus,
  TransactionStatus,
  FlutterwaveWebhookPayload
} from '@/src/types/subscription';

export class SubscriptionWorkflowHandler {
  private subscriptionService: SubscriptionService;
  private flutterwaveService: FlutterwaveService;
  private notificationService: SubscriptionNotificationService;

  constructor() {
    this.subscriptionService = new SubscriptionService();
    this.flutterwaveService = new FlutterwaveService();
    this.notificationService = new SubscriptionNotificationService();
  }

  // Subscription Lifecycle Workflows
  async processSubscriptionCreation(subscriptionData: any): Promise<void> {
    try {
      console.log('Processing subscription creation:', subscriptionData);

      // Step 1: Validate provider eligibility
      const validationResult = await this.subscriptionService.canProviderAccessFeature(
        subscriptionData.provider_id, 
        'can_create_listing'
      );

      if (!validationResult.success) {
        throw new Error('Provider validation failed');
      }

      // Step 2: Create subscription record
      const subscription = await this.subscriptionService.createSubscription(subscriptionData);
      if (!subscription.success) {
        const msg = typeof subscription.error === 'string'
          ? subscription.error
          : subscription.error?.message || 'Failed to create subscription';
        throw new Error(msg);
      }

      // Step 3: Process initial payment if not in trial
      if (!subscriptionData.trial_days) {
        await this.processInitialPayment(subscription.data!);
      }

      // Step 4: Update provider profile with subscription status
      await this.updateProviderSubscriptionStatus(subscriptionData.provider_id, 'active');

      console.log('Subscription creation completed successfully');
    } catch (error) {
      console.error('Subscription creation workflow failed:', error);
      throw error;
    }
  }

  async processSubscriptionRenewal(subscriptionId: string): Promise<void> {
    try {
      console.log('Processing subscription renewal:', subscriptionId);

      // Step 1: Get subscription details
      const subscriptionResult = await this.subscriptionService.getSubscription(subscriptionId);
      if (!subscriptionResult.success) {
        throw new Error('Subscription not found');
      }

      const subscription = subscriptionResult.data!;

      // Step 2: Check if subscription should auto-renew
      if (!subscription.auto_renew || subscription.status === 'cancelled') {
        console.log('Subscription not set for auto-renewal or cancelled');
        return;
      }

      // Step 3: Calculate renewal amount
      const plan = subscription.plan!;
      const amount = subscription.billing_cycle === 'yearly' && plan.price_yearly 
        ? plan.price_yearly 
        : plan.price_monthly;

      // Step 4: Process renewal payment
      const paymentResult = await this.subscriptionService.processPayment({
        subscription_id: subscriptionId,
        amount,
        currency: plan.currency,
        payment_method_id: subscription.payment_method_id,
        description: `${plan.name} subscription renewal`
      });

      if (!paymentResult.success) {
        await this.handleFailedRenewal(subscription);
        return;
      }

      // Step 5: Update subscription period
      await this.extendSubscriptionPeriod(subscriptionId, subscription.billing_cycle);

      // Step 6: Send renewal confirmation
      await this.notificationService.sendPaymentSuccessful(paymentResult.data! as any);

      console.log('Subscription renewal completed successfully');
    } catch (error) {
      console.error('Subscription renewal workflow failed:', error);
      await this.handleFailedRenewal(subscriptionId as any);
    }
  }

  async processSubscriptionCancellation(subscriptionId: string, immediate: boolean = false): Promise<void> {
    try {
      console.log('Processing subscription cancellation:', subscriptionId, { immediate });

      // Step 1: Cancel in Flutterwave
      const subscriptionResult = await this.subscriptionService.getSubscription(subscriptionId);
      if (subscriptionResult.success && subscriptionResult.data?.flutterwave_subscription_id) {
        await this.flutterwaveService.cancelSubscription(
          subscriptionResult.data.flutterwave_subscription_id
        );
      }

      // Step 2: Update subscription status
      const cancelledAt = new Date().toISOString();
      const status: SubscriptionStatus = immediate ? 'cancelled' : 'active';

      await supabase
        .from('provider_subscriptions')
        .update({
          status,
          cancelled_at: cancelledAt,
          auto_renew: false
        })
        .eq('id', subscriptionId);

      // Step 3: Handle feature access
      if (immediate) {
        const subscription = subscriptionResult.data!;
        await this.revokeProviderFeatures(subscription.provider_id);
      }

      // Step 4: Send cancellation notification
      if (subscriptionResult.success) {
        await this.notificationService.sendSubscriptionCancelled(subscriptionResult.data!);
      }

      console.log('Subscription cancellation completed successfully');
    } catch (error) {
      console.error('Subscription cancellation workflow failed:', error);
      throw error;
    }
  }

  async processTrialExpiration(subscriptionId: string): Promise<void> {
    try {
      console.log('Processing trial expiration:', subscriptionId);

      const subscriptionResult = await this.subscriptionService.getSubscription(subscriptionId);
      if (!subscriptionResult.success) {
        throw new Error('Subscription not found');
      }

      const subscription = subscriptionResult.data!;

      // Step 1: Check if trial has actually expired
      const now = new Date();
      const trialEnd = subscription.trial_end ? new Date(subscription.trial_end) : null;

      if (!trialEnd || trialEnd > now) {
        console.log('Trial has not expired yet');
        return;
      }

      // Step 2: Attempt to process first payment
      const plan = subscription.plan!;
      const amount = subscription.billing_cycle === 'yearly' && plan.price_yearly 
        ? plan.price_yearly 
        : plan.price_monthly;

      const paymentResult = await this.subscriptionService.processPayment({
        subscription_id: subscriptionId,
        amount,
        currency: plan.currency,
        payment_method_id: subscription.payment_method_id,
        description: `${plan.name} subscription - trial conversion`
      });

      if (paymentResult.success) {
        // Step 3: Convert trial to paid subscription
        await this.convertTrialToSubscription(subscriptionId);
        await this.notificationService.sendPaymentSuccessful(paymentResult.data! as any);
      } else {
        // Step 4: Suspend subscription due to payment failure
        await this.suspendSubscription(subscriptionId, 'Trial expired - payment failed');
        await this.notificationService.sendTrialExpired(subscription);
      }

      console.log('Trial expiration processed successfully');
    } catch (error) {
      console.error('Trial expiration workflow failed:', error);
      throw error;
    }
  }

  async processFailedPayment(transactionId: string): Promise<void> {
    try {
      console.log('Processing failed payment:', transactionId);

      // Step 1: Get transaction and subscription details
      const { data: transaction, error } = await supabase
        .from('payment_transactions')
        .select(`
          *,
          subscription:provider_subscriptions(*)
        `)
        .eq('id', transactionId)
        .single();

      if (error || !transaction) {
        throw new Error('Transaction not found');
      }

      const subscription = transaction.subscription as ProviderSubscription;

      // Step 2: Update subscription to past_due
      await supabase
        .from('provider_subscriptions')
        .update({ status: 'past_due' as SubscriptionStatus })
        .eq('id', subscription.id);

      // Step 3: Send failure notification
      await this.notificationService.sendPaymentFailed(transaction as PaymentTransaction);

      // Step 4: Schedule retry attempts (this would be handled by a background job)
      await this.schedulePaymentRetry(transactionId);

      console.log('Failed payment processed successfully');
    } catch (error) {
      console.error('Failed payment workflow failed:', error);
      throw error;
    }
  }

  async processWebhookEvent(eventType: string, payload: FlutterwaveWebhookPayload): Promise<void> {
    try {
      console.log('Processing webhook event:', eventType);

      switch (eventType) {
        case 'charge.completed':
          await this.handleChargeCompleted(payload);
          break;
        
        case 'charge.failed':
          await this.handleChargeFailed(payload);
          break;
        
        case 'subscription.charged':
          await this.handleSubscriptionCharged(payload);
          break;
        
        case 'subscription.failed':
          await this.handleSubscriptionPaymentFailed(payload);
          break;
        
        default:
          console.log(`Unhandled webhook event: ${eventType}`);
      }

      // Log webhook event
      await supabase
        .from('payment_webhooks')
        .insert({
          provider_name: 'flutterwave',
          event_type: eventType,
          event_id: payload.data.id,
          status: 'processed',
          payload: payload,
          processed_at: new Date().toISOString()
        });

    } catch (error) {
      console.error('Webhook processing failed:', error);
      
      // Log failed webhook
      await supabase
        .from('payment_webhooks')
        .insert({
          provider_name: 'flutterwave',
          event_type: eventType,
          status: 'failed',
          payload: payload,
          error_message: error instanceof Error ? error.message : 'Unknown error'
        });
    }
  }

  // Background Job Workflows
  async processExpirationReminders(): Promise<number> {
    try {
      console.log('Processing expiration reminders');

      // Send reminders for subscriptions expiring in 7, 3, and 1 days
      const reminderDays = [7, 3, 1];
      let totalSent = 0;

      for (const days of reminderDays) {
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + days);
        
        const startOfDay = new Date(targetDate);
        startOfDay.setHours(0, 0, 0, 0);
        
        const endOfDay = new Date(targetDate);
        endOfDay.setHours(23, 59, 59, 999);

        const { data: subscriptions, error } = await supabase
          .from('provider_subscriptions')
          .select(`
            *,
            plan:subscription_plans(*)
          `)
          .in('status', ['active', 'past_due'])
          .gte('current_period_end', startOfDay.toISOString())
          .lte('current_period_end', endOfDay.toISOString())
          .eq('auto_renew', false); // Only for non-auto-renewing subscriptions

        if (error) throw error;

        for (const subscription of subscriptions || []) {
          await this.notificationService.sendSubscriptionExpiring(subscription, days);
          totalSent++;
        }
      }

      console.log(`Sent ${totalSent} expiration reminders`);
      return totalSent;
    } catch (error) {
      console.error('Expiration reminders workflow failed:', error);
      return 0;
    }
  }

  async processExpiredSubscriptions(): Promise<number> {
    try {
      console.log('Processing expired subscriptions');

      const { data: expiredSubscriptions, error } = await supabase
        .from('provider_subscriptions')
        .select('*')
        .in('status', ['active', 'past_due'])
        .lt('current_period_end', new Date().toISOString());

      if (error) throw error;

      let processed = 0;
      for (const subscription of expiredSubscriptions || []) {
        // Update status to expired
        await supabase
          .from('provider_subscriptions')
          .update({ status: 'inactive' as SubscriptionStatus })
          .eq('id', subscription.id);

        // Revoke provider features
        await this.revokeProviderFeatures(subscription.provider_id);

        // Send expiration notification
        await this.notificationService.sendSubscriptionExpired(subscription);
        
        processed++;
      }

      console.log(`Processed ${processed} expired subscriptions`);
      return processed;
    } catch (error) {
      console.error('Expired subscriptions workflow failed:', error);
      return 0;
    }
  }

  // Private Helper Methods
  private async processInitialPayment(subscription: ProviderSubscription): Promise<void> {
    const plan = subscription.plan!;
    const amount = subscription.billing_cycle === 'yearly' && plan.price_yearly 
      ? plan.price_yearly 
      : plan.price_monthly;

    const paymentResult = await this.subscriptionService.processPayment({
      subscription_id: subscription.id,
      amount,
      currency: plan.currency,
      payment_method_id: subscription.payment_method_id,
      description: `${plan.name} subscription - initial payment`
    });

    if (!paymentResult.success) {
      throw new Error('Initial payment failed');
    }
  }

  private async handleFailedRenewal(subscription: ProviderSubscription): Promise<void> {
    // Update subscription to past_due
    await supabase
      .from('provider_subscriptions')
      .update({ status: 'past_due' as SubscriptionStatus })
      .eq('id', subscription.id);

    // Schedule retry attempts
    await this.schedulePaymentRetry(subscription.id);
  }

  private async extendSubscriptionPeriod(subscriptionId: string, billingCycle: 'monthly' | 'yearly'): Promise<void> {
    const { data: subscription } = await supabase
      .from('provider_subscriptions')
      .select('current_period_end')
      .eq('id', subscriptionId)
      .single();

    if (!subscription) return;

    const currentEnd = new Date(subscription.current_period_end);
    const newEnd = new Date(currentEnd);

    if (billingCycle === 'yearly') {
      newEnd.setFullYear(currentEnd.getFullYear() + 1);
    } else {
      newEnd.setMonth(currentEnd.getMonth() + 1);
    }

    await supabase
      .from('provider_subscriptions')
      .update({
        current_period_start: currentEnd.toISOString(),
        current_period_end: newEnd.toISOString(),
        next_billing_date: newEnd.toISOString(),
        status: 'active' as SubscriptionStatus
      })
      .eq('id', subscriptionId);
  }

  private async revokeProviderFeatures(providerId: string): Promise<void> {
    // This would disable premium features for the provider
    // Implementation depends on how features are stored/cached
    console.log(`Revoking premium features for provider: ${providerId}`);
  }

  private async suspendSubscription(subscriptionId: string, reason: string): Promise<void> {
    await supabase
      .from('provider_subscriptions')
      .update({ 
        status: 'suspended' as SubscriptionStatus,
        cancellation_reason: reason
      })
      .eq('id', subscriptionId);
  }

  private async convertTrialToSubscription(subscriptionId: string): Promise<void> {
    const now = new Date();
    const nextPeriodEnd = new Date(now);
    
    // Get subscription to check billing cycle
    const { data: subscription } = await supabase
      .from('provider_subscriptions')
      .select('billing_cycle')
      .eq('id', subscriptionId)
      .single();

    if (subscription?.billing_cycle === 'yearly') {
      nextPeriodEnd.setFullYear(now.getFullYear() + 1);
    } else {
      nextPeriodEnd.setMonth(now.getMonth() + 1);
    }

    await supabase
      .from('provider_subscriptions')
      .update({
        status: 'active' as SubscriptionStatus,
        current_period_start: now.toISOString(),
        current_period_end: nextPeriodEnd.toISOString(),
        next_billing_date: nextPeriodEnd.toISOString()
      })
      .eq('id', subscriptionId);
  }

  private async schedulePaymentRetry(transactionId: string): Promise<void> {
    // This would integrate with a job queue system
    console.log(`Scheduling payment retry for transaction: ${transactionId}`);
  }

  private async updateProviderSubscriptionStatus(providerId: string, status: string): Promise<void> {
    // Update provider profile with subscription status
    await supabase
      .from('provider_profiles')
      .update({ 
        subscription_status: status,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', providerId);
  }

  // Webhook Event Handlers
  private async handleChargeCompleted(payload: FlutterwaveWebhookPayload): Promise<void> {
    const txRef = payload.data.tx_ref;
    
    await supabase
      .from('payment_transactions')
      .update({
        status: 'completed' as TransactionStatus,
        external_transaction_id: payload.data.flw_ref,
        processed_at: new Date().toISOString(),
        gateway_response: payload.data
      })
      .eq('external_reference', txRef);
  }

  private async handleChargeFailed(payload: FlutterwaveWebhookPayload): Promise<void> {
    const txRef = payload.data.tx_ref;
    
    await supabase
      .from('payment_transactions')
      .update({
        status: 'failed' as TransactionStatus,
        failure_reason: payload.data.processor_response || 'Payment failed',
        gateway_response: payload.data
      })
      .eq('external_reference', txRef);
  }

  private async handleSubscriptionCharged(payload: FlutterwaveWebhookPayload): Promise<void> {
    // Handle successful subscription recurring payment
    console.log('Subscription charged successfully:', payload.data);
  }

  private async handleSubscriptionPaymentFailed(payload: FlutterwaveWebhookPayload): Promise<void> {
    // Handle failed subscription recurring payment
    console.log('Subscription payment failed:', payload.data);
  }
}
