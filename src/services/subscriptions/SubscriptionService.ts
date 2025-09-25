import { supabase } from '@/src/services/supabase';
import {
  SubscriptionPlan,
  ProviderSubscription,
  PaymentTransaction,
  SubscriptionInvoice,
  CreateSubscriptionRequest,
  UpdateSubscriptionRequest,
  CancelSubscriptionRequest,
  ProcessPaymentRequest,
  PaymentResult,
  SubscriptionMetrics,
  PaymentMetrics,
  SubscriptionFeatures,
  SubscriptionStatus,
  TransactionStatus,
  SubscriptionError,
  PaymentError
} from '@/src/types/subscription';
import { ISubscriptionService } from '@/src/interfaces/ISubscriptionService';
import { ApiResponse } from '@/src/types/models';
import { FlutterwaveService } from './FlutterwaveService';
import { SubscriptionNotificationService } from './SubscriptionNotificationService';
import { SubscriptionValidator } from './SubscriptionValidator';

export class SubscriptionService implements ISubscriptionService {
  private flutterwaveService: FlutterwaveService;
  private notificationService: SubscriptionNotificationService;
  private validator: SubscriptionValidator;

  constructor() {
    this.flutterwaveService = new FlutterwaveService();
    this.notificationService = new SubscriptionNotificationService();
    this.validator = new SubscriptionValidator();
  }

  // Subscription Plan Management
  async getPlans(): Promise<ApiResponse<SubscriptionPlan[]>> {
    try {
      const { data, error } = await supabase
        .from('subscription_plans')
        .select('*')
        .eq('active', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Subscription plans retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  async getPlan(planId: string): Promise<ApiResponse<SubscriptionPlan>> {
    try {
      const { data, error } = await supabase
        .from('subscription_plans')
        .select('*')
        .eq('id', planId)
        .eq('active', true)
        .single();

      if (error) throw error;
      if (!data) throw new SubscriptionError('Plan not found', 'PLAN_NOT_FOUND');

      return {
        success: true,
        data,
        message: 'Subscription plan retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getPlanBySlug(slug: string): Promise<ApiResponse<SubscriptionPlan>> {
    try {
      const { data, error } = await supabase
        .from('subscription_plans')
        .select('*')
        .eq('slug', slug)
        .eq('active', true)
        .single();

      if (error) throw error;
      if (!data) throw new SubscriptionError('Plan not found', 'PLAN_NOT_FOUND');

      return {
        success: true,
        data,
        message: 'Subscription plan retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Subscription Management
  async createSubscription(request: CreateSubscriptionRequest): Promise<ApiResponse<ProviderSubscription>> {
    try {
      // Validate request
      const validation = await this.validator.validateSubscriptionCreation(request);
      if (!validation.success) {
        const msg = typeof validation.error === 'string'
          ? validation.error
          : validation.error?.message || 'Validation failed';
        throw new SubscriptionError(msg, 'VALIDATION_FAILED');
      }

      // Check if provider already has active subscription
      const existingSubscription = await this.getProviderSubscription(request.provider_id);
      if (existingSubscription.success && existingSubscription.data) {
        throw new SubscriptionError('Provider already has an active subscription', 'SUBSCRIPTION_EXISTS');
      }

      // Get plan details
      const planResult = await this.getPlan(request.plan_id);
      if (!planResult.success || !planResult.data) {
        throw new SubscriptionError('Invalid subscription plan', 'INVALID_PLAN');
      }

      const plan = planResult.data;
      const now = new Date();
      const periodEnd = new Date(now);
      
      if (request.billing_cycle === 'yearly') {
        periodEnd.setFullYear(now.getFullYear() + 1);
      } else {
        periodEnd.setMonth(now.getMonth() + 1);
      }

      // Calculate trial end date
      let trialEnd: Date | undefined;
      if (request.trial_days && request.trial_days > 0) {
        trialEnd = new Date(now);
        trialEnd.setDate(now.getDate() + request.trial_days);
      }

      // Create subscription record
      const subscriptionData = {
        provider_id: request.provider_id,
        plan_id: request.plan_id,
        status: 'active' as SubscriptionStatus,
        billing_cycle: request.billing_cycle,
        current_period_start: now.toISOString(),
        current_period_end: periodEnd.toISOString(),
        trial_start: request.trial_days ? now.toISOString() : undefined,
        trial_end: trialEnd?.toISOString(),
        auto_renew: request.auto_renew ?? true,
        payment_method_id: request.payment_method_id,
        next_billing_date: trialEnd ? trialEnd.toISOString() : periodEnd.toISOString()
      };

      const { data, error } = await supabase
        .from('provider_subscriptions')
        .insert(subscriptionData)
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .single();

      if (error) throw error;

      // Create Flutterwave subscription if not in trial
      if (!trialEnd) {
        const amount = request.billing_cycle === 'yearly' && plan.price_yearly 
          ? plan.price_yearly 
          : plan.price_monthly;

        try {
          await this.flutterwaveService.createSubscription({
            provider_id: request.provider_id,
            plan_id: request.plan_id,
            amount,
            currency: plan.currency,
            billing_cycle: request.billing_cycle,
            payment_method_id: request.payment_method_id
          });
        } catch (flwError) {
          console.error('Flutterwave subscription creation failed:', flwError);
          // Don't fail the entire process, just log the error
        }
      }

      // Send welcome notification
      await this.notificationService.sendSubscriptionWelcome(data);

      return {
        success: true,
        data,
        message: 'Subscription created successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getCurrentSubscription(providerId: string): Promise<ApiResponse<ProviderSubscription>> {
    try {
      const { data, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*),
          payment_method:payment_methods(*)
        `)
        .eq('provider_id', providerId)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (error) throw error;
      if (!data) throw new SubscriptionError('No active subscription found', 'SUBSCRIPTION_NOT_FOUND');

      return {
        success: true,
        data,
        message: 'Current subscription retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getSubscription(subscriptionId: string): Promise<ApiResponse<ProviderSubscription>> {
    try {
      const { data, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*),
          payment_method:payment_methods(*)
        `)
        .eq('id', subscriptionId)
        .single();

      if (error) throw error;
      if (!data) throw new SubscriptionError('Subscription not found', 'SUBSCRIPTION_NOT_FOUND');

      return {
        success: true,
        data,
        message: 'Subscription retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getProviderSubscription(providerId: string): Promise<ApiResponse<ProviderSubscription | null>> {
    try {
      const { data, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*),
          payment_method:payment_methods(*)
        `)
        .eq('provider_id', providerId)
        .in('status', ['active', 'past_due'])
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows returned

      return {
        success: true,
        data: data || null,
        message: data ? 'Subscription retrieved successfully' : 'No active subscription found'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }


  async updateSubscription(subscriptionId: string, updates: UpdateSubscriptionRequest): Promise<ApiResponse<ProviderSubscription>> {
    try {
      // Validate update request
      const validation = await this.validator.validateSubscriptionUpdate(subscriptionId, updates);
      if (!validation.success) {
        const msg = typeof validation.error === 'string'
          ? validation.error
          : validation.error?.message || 'Validation failed';
        throw new SubscriptionError(msg, 'VALIDATION_FAILED');
      }

      // Get current subscription
      const currentResult = await this.getSubscription(subscriptionId);
      if (!currentResult.success || !currentResult.data) {
        throw new SubscriptionError('Subscription not found', 'SUBSCRIPTION_NOT_FOUND');
      }

      const currentSubscription = currentResult.data;

      // Handle plan changes (upgrades/downgrades)
      if (updates.plan_id && updates.plan_id !== currentSubscription.plan_id) {
        return await this.changePlan(subscriptionId, updates.plan_id);
      }

      // Update subscription
      const { data, error } = await supabase
        .from('provider_subscriptions')
        .update(updates)
        .eq('id', subscriptionId)
        .select(`
          *,
          plan:subscription_plans(*),
          payment_method:payment_methods(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data,
        message: 'Subscription updated successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async cancelSubscription(subscriptionId: string, request: CancelSubscriptionRequest): Promise<ApiResponse<ProviderSubscription>> {
    try {
      const validation = await this.validator.canSubscriptionBeCancelled(subscriptionId);
      if (!validation.success) {
        const msg = typeof validation.error === 'string'
          ? validation.error
          : validation.error?.message || 'Cancellation not allowed';
        throw new SubscriptionError(msg, 'CANCELLATION_NOT_ALLOWED');
      }

      const cancelledAt = new Date().toISOString();
      const status: SubscriptionStatus = request.immediate ? 'cancelled' : 'active';

      const { data, error } = await supabase
        .from('provider_subscriptions')
        .update({
          status,
          cancelled_at: cancelledAt,
          cancellation_reason: request.reason,
          auto_renew: false
        })
        .eq('id', subscriptionId)
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .single();

      if (error) throw error;

      // Cancel Flutterwave subscription
      if (data.flutterwave_subscription_id) {
        try {
          await this.flutterwaveService.cancelSubscription(data.flutterwave_subscription_id);
        } catch (flwError) {
          console.error('Flutterwave cancellation failed:', flwError);
        }
      }

      // Send cancellation notification
      await this.notificationService.sendSubscriptionCancelled(data);

      return {
        success: true,
        data,
        message: request.immediate 
          ? 'Subscription cancelled immediately' 
          : 'Subscription will be cancelled at the end of current period'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async reactivateSubscription(subscriptionId: string): Promise<ApiResponse<ProviderSubscription>> {
    try {
      const { data, error } = await supabase
        .from('provider_subscriptions')
        .update({
          status: 'active' as SubscriptionStatus,
          cancelled_at: null,
          cancellation_reason: null,
          auto_renew: true
        })
        .eq('id', subscriptionId)
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data,
        message: 'Subscription reactivated successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Feature Access Control
  async getProviderFeatures(providerId: string): Promise<ApiResponse<SubscriptionFeatures>> {
    try {
      const subscriptionResult = await this.getProviderSubscription(providerId);
      
      if (!subscriptionResult.success || !subscriptionResult.data?.plan) {
        // Return free tier features if no subscription
        return {
          success: true,
          data: {
            listing_limit: 1,
            image_limit_per_listing: 3,
            boost_credits: 0,
            priority_support: false,
            analytics_access: false,
            verification_priority: false,
            can_create_listing: true,
            can_upload_images: true,
            can_boost_listing: false,
            can_access_analytics: false
          },
          message: 'Free tier features'
        };
      }

      const plan = subscriptionResult.data.plan;
      const subscription = subscriptionResult.data;

      // Check if subscription is active
      const isActive = subscription.status === 'active' && 
        new Date(subscription.current_period_end) > new Date();

      const features: SubscriptionFeatures = {
        listing_limit: plan.listing_limit,
        image_limit_per_listing: plan.image_limit_per_listing,
        boost_credits: plan.boost_credits,
        priority_support: plan.priority_support,
        analytics_access: plan.analytics_access,
        verification_priority: plan.verification_priority,
        can_create_listing: isActive,
        can_upload_images: isActive,
        can_boost_listing: isActive && plan.boost_credits > 0,
        can_access_analytics: isActive && plan.analytics_access
      };

      return {
        success: true,
        data: features,
        message: 'Provider features retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async canProviderAccessFeature(providerId: string, feature: keyof SubscriptionFeatures): Promise<ApiResponse<boolean>> {
    try {
      const featuresResult = await this.getProviderFeatures(providerId);
      if (!featuresResult.success) {
        const msg = typeof featuresResult.error === 'string'
          ? featuresResult.error
          : featuresResult.error?.message || 'Unknown error';
        throw new Error(msg);
      }

      const hasAccess = featuresResult.data![feature] as boolean;

      return {
        success: true,
        data: hasAccess,
        message: hasAccess ? 'Feature access granted' : 'Feature access denied'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async enforceFeatureLimit(providerId: string, feature: string, currentUsage: number): Promise<ApiResponse<boolean>> {
    try {
      const featuresResult = await this.getProviderFeatures(providerId);
      if (!featuresResult.success) {
        const msg = typeof featuresResult.error === 'string'
          ? featuresResult.error
          : featuresResult.error?.message || 'Unknown error';
        throw new Error(msg);
      }

      const features = featuresResult.data!;
      
      let limit: number;
      switch (feature) {
        case 'listings':
          limit = features.listing_limit;
          break;
        case 'images_per_listing':
          limit = features.image_limit_per_listing;
          break;
        case 'boost_credits':
          limit = features.boost_credits;
          break;
        default:
          throw new Error(`Unknown feature: ${feature}`);
      }

      const withinLimit = limit === -1 || currentUsage < limit;

      return {
        success: true,
        data: withinLimit,
        message: withinLimit 
          ? 'Usage within limits' 
          : `Usage limit exceeded. Current: ${currentUsage}, Limit: ${limit}`
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  // Payment Processing
  async processPayment(request: ProcessPaymentRequest): Promise<ApiResponse<PaymentResult>> {
    try {
      const subscriptionResult = await this.getSubscription(request.subscription_id);
      if (!subscriptionResult.success) {
        throw new PaymentError('Subscription not found', 'SUBSCRIPTION_NOT_FOUND');
      }

      const subscription = subscriptionResult.data!;

      // Create transaction record
      const transaction = {
        subscription_id: request.subscription_id,
        payment_method_id: request.payment_method_id,
        type: 'subscription_payment' as const,
        status: 'pending' as TransactionStatus,
        amount: request.amount,
        currency: request.currency || 'UGX',
        description: request.description || 'Subscription payment',
        metadata: request.metadata || {}
      };

      const { data: transactionData, error: transactionError } = await supabase
        .from('payment_transactions')
        .insert(transaction)
        .select()
        .single();

      if (transactionError) throw transactionError;

      // Process payment with Flutterwave
      const paymentResult = await this.flutterwaveService.processCardPayment({
        transaction_id: transactionData.id,
        amount: request.amount,
        currency: request.currency || 'UGX',
        payment_method_id: request.payment_method_id,
        metadata: request.metadata
      });

      if (!paymentResult.success) {
        // Update transaction as failed
        await supabase
          .from('payment_transactions')
          .update({
            status: 'failed' as TransactionStatus,
            failure_reason: paymentResult.error,
            gateway_response: paymentResult.data || {}
          })
          .eq('id', transactionData.id);

        return paymentResult;
      }

      // Update transaction as completed
      await supabase
        .from('payment_transactions')
        .update({
          status: 'completed' as TransactionStatus,
          external_transaction_id: paymentResult.data?.transaction_id,
          processed_at: new Date().toISOString(),
          gateway_response: paymentResult.data || {}
        })
        .eq('id', transactionData.id);

      // Send success notification
      const updatedTransaction = { ...transactionData, ...paymentResult.data };
      await this.notificationService.sendPaymentSuccessful(updatedTransaction as PaymentTransaction);

      return {
        success: true,
        data: {
          success: true,
          transaction_id: transactionData.id,
          external_transaction_id: paymentResult.data?.transaction_id,
          status: 'completed',
          amount: request.amount,
          currency: request.currency || 'UGX'
        },
        message: 'Payment processed successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: {
          success: false,
          status: 'failed',
          failure_reason: error.message
        }
      };
    }
  }

  // Placeholder implementations for remaining methods
  async retryFailedPayment(transactionId: string): Promise<ApiResponse<PaymentResult>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async refundPayment(transactionId: string, reason?: string): Promise<ApiResponse<PaymentResult>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async generateInvoice(subscriptionId: string): Promise<ApiResponse<SubscriptionInvoice>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getInvoice(invoiceId: string): Promise<ApiResponse<SubscriptionInvoice>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getSubscriptionInvoices(subscriptionId: string): Promise<ApiResponse<SubscriptionInvoice[]>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getProviderInvoices(providerId: string, limit?: number, offset?: number): Promise<ApiResponse<SubscriptionInvoice[]>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async markInvoicePaid(invoiceId: string, transactionId: string): Promise<ApiResponse<SubscriptionInvoice>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getTransaction(transactionId: string): Promise<ApiResponse<PaymentTransaction>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getSubscriptionTransactions(subscriptionId: string): Promise<ApiResponse<PaymentTransaction[]>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getProviderTransactions(providerId: string, limit?: number, offset?: number): Promise<ApiResponse<PaymentTransaction[]>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async checkTrialExpiration(subscriptionId: string): Promise<ApiResponse<boolean>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async processSubscriptionRenewal(subscriptionId: string): Promise<ApiResponse<ProviderSubscription>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async handleFailedPayment(transactionId: string): Promise<ApiResponse<void>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async suspendSubscription(subscriptionId: string, reason: string): Promise<ApiResponse<ProviderSubscription>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getSubscriptionMetrics(providerId?: string): Promise<ApiResponse<SubscriptionMetrics>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async getPaymentMetrics(providerId?: string): Promise<ApiResponse<PaymentMetrics>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async generateSubscriptionReport(providerId: string, startDate: string, endDate: string): Promise<ApiResponse<any>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async processWebhook(provider: string, eventType: string, payload: any): Promise<ApiResponse<void>> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  async verifyWebhookSignature(provider: string, payload: string, signature: string): Promise<boolean> {
    // Implementation needed
    throw new Error('Method not implemented');
  }

  // Private helper methods
  private async changePlan(subscriptionId: string, newPlanId: string): Promise<ApiResponse<ProviderSubscription>> {
    // Implementation for plan changes (upgrades/downgrades)
    throw new Error('Method not implemented');
  }
}
