import { ISubscriptionValidator } from '@/src/interfaces/ISubscriptionService';
import { ApiResponse } from '@/src/types/models';
import {
  CreateSubscriptionRequest,
  UpdateSubscriptionRequest,
  SubscriptionError,
} from '@/src/types/subscription';
import { supabase } from '@/src/services/supabase';

export class SubscriptionValidator implements ISubscriptionValidator {

  // Validation Rules
  async validateSubscriptionCreation(request: CreateSubscriptionRequest): Promise<ApiResponse<boolean>> {
    try {
      const errors: string[] = [];

      // Required field validation
      if (!request.provider_id) {
        errors.push('Provider ID is required');
      }

      if (!request.plan_id) {
        errors.push('Plan ID is required');
      }

      if (!request.billing_cycle || !['monthly', 'yearly'].includes(request.billing_cycle)) {
        errors.push('Valid billing cycle (monthly/yearly) is required');
      }

      // Validate provider exists and is a provider
      if (request.provider_id) {
        const { data: provider, error } = await supabase
          .from('users')
          .select('id, role')
          .eq('id', request.provider_id)
          .eq('role', 'provider')
          .single();

        if (error || !provider) {
          errors.push('Invalid provider ID or user is not a provider');
        }
      }

      // Validate plan exists and is active
      if (request.plan_id) {
        const { data: plan, error } = await supabase
          .from('subscription_plans')
          .select('id, active, price_monthly, price_yearly')
          .eq('id', request.plan_id)
          .single();

        if (error || !plan) {
          errors.push('Subscription plan not found');
        } else if (!plan.active) {
          errors.push('Subscription plan is not active');
        } else {
          // Validate pricing based on billing cycle
          if (request.billing_cycle === 'yearly' && !plan.price_yearly) {
            errors.push('Yearly billing not available for this plan');
          }
        }
      }

      // Validate trial days
      if (request.trial_days !== undefined) {
        if (request.trial_days < 0 || request.trial_days > 90) {
          errors.push('Trial days must be between 0 and 90');
        }
      }

      // Validate payment method if provided
      if (request.payment_method_id) {
        const paymentValidation = await this.validatePaymentMethod(request.payment_method_id, request.provider_id);
        if (!paymentValidation.success) {
          const msg = typeof paymentValidation.error === 'string'
            ? paymentValidation.error
            : paymentValidation.error?.message || 'Invalid payment method';
          errors.push(msg);
        }
      }

      if (errors.length > 0) {
        return {
          success: false,
          error: errors.join('; '),
          data: false
        };
      }

      return {
        success: true,
        data: true,
        message: 'Validation passed'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async validateSubscriptionUpdate(subscriptionId: string, updates: UpdateSubscriptionRequest): Promise<ApiResponse<boolean>> {
    try {
      const errors: string[] = [];

      // Validate subscription exists
      const { data: subscription, error } = await supabase
        .from('provider_subscriptions')
        .select('id, provider_id, status, plan_id')
        .eq('id', subscriptionId)
        .single();

      if (error || !subscription) {
        errors.push('Subscription not found');
      }

      // Validate billing cycle
      if (updates.billing_cycle && !['monthly', 'yearly'].includes(updates.billing_cycle)) {
        errors.push('Invalid billing cycle');
      }

      // Validate plan change
      if (updates.plan_id && subscription) {
        const planValidation = await this.canSubscriptionBeUpgraded(subscriptionId, updates.plan_id);
        if (!planValidation.success) {
          const msg = typeof planValidation.error === 'string'
            ? planValidation.error
            : planValidation.error?.message || 'Plan change not allowed';
          errors.push(msg);
        }
      }

      // Validate payment method
      if (updates.payment_method_id && subscription) {
        const paymentValidation = await this.validatePaymentMethod(updates.payment_method_id, subscription.provider_id);
        if (!paymentValidation.success) {
          const msg = typeof paymentValidation.error === 'string'
            ? paymentValidation.error
            : paymentValidation.error?.message || 'Invalid payment method';
          errors.push(msg);
        }
      }

      if (errors.length > 0) {
        return {
          success: false,
          error: errors.join('; '),
          data: false
        };
      }

      return {
        success: true,
        data: true,
        message: 'Update validation passed'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async validatePaymentAmount(amount: number, currency: string): Promise<ApiResponse<boolean>> {
    try {
      const errors: string[] = [];

      // Amount validation
      if (!amount || amount <= 0) {
        errors.push('Payment amount must be greater than 0');
      }

      // Minimum amount validation by currency
      const minimums = {
        'UGX': 1000,  // 1,000 UGX minimum
        'USD': 1,     // $1 minimum
        'EUR': 1,     // €1 minimum
        'GBP': 1      // £1 minimum
      };

      const minAmount = minimums[currency as keyof typeof minimums] || 1000;
      if (amount < minAmount) {
        errors.push(`Minimum amount for ${currency} is ${minAmount}`);
      }

      // Maximum amount validation (anti-fraud)
      const maximums = {
        'UGX': 50000000,  // 50M UGX maximum
        'USD': 10000,     // $10,000 maximum
        'EUR': 10000,     // €10,000 maximum
        'GBP': 10000      // £10,000 maximum
      };

      const maxAmount = maximums[currency as keyof typeof maximums] || 50000000;
      if (amount > maxAmount) {
        errors.push(`Maximum amount for ${currency} is ${maxAmount}`);
      }

      // Currency validation
      const supportedCurrencies = ['UGX', 'USD', 'EUR', 'GBP'];
      if (!supportedCurrencies.includes(currency)) {
        errors.push('Unsupported currency');
      }

      if (errors.length > 0) {
        return {
          success: false,
          error: errors.join('; '),
          data: false
        };
      }

      return {
        success: true,
        data: true,
        message: 'Payment amount is valid'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async validateBillingCycle(cycle: string): Promise<ApiResponse<boolean>> {
    try {
      const validCycles = ['monthly', 'yearly'];
      const isValid = validCycles.includes(cycle);

      return {
        success: true,
        data: isValid,
        message: isValid ? 'Valid billing cycle' : 'Invalid billing cycle. Must be monthly or yearly'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async validatePaymentMethod(paymentMethodId: string, providerId: string): Promise<ApiResponse<boolean>> {
    try {
      const { data: paymentMethod, error } = await supabase
        .from('payment_methods')
        .select('id, provider_id, active, expires_at, type')
        .eq('id', paymentMethodId)
        .eq('provider_id', providerId)
        .single();

      if (error || !paymentMethod) {
        return {
          success: false,
          error: 'Payment method not found or access denied',
          data: false
        };
      }

      if (!paymentMethod.active) {
        return {
          success: false,
          error: 'Payment method is inactive',
          data: false
        };
      }

      // Check if payment method has expired (for cards)
      if (paymentMethod.expires_at && paymentMethod.type === 'card') {
        const expiryDate = new Date(paymentMethod.expires_at);
        if (expiryDate < new Date()) {
          return {
            success: false,
            error: 'Payment method has expired',
            data: false
          };
        }
      }

      return {
        success: true,
        data: true,
        message: 'Payment method is valid'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  // Business Rules
  async canProviderSubscribe(providerId: string, planId: string): Promise<ApiResponse<boolean>> {
    try {
      // Check if provider already has an active subscription
      const { data: existingSubscription, error } = await supabase
        .from('provider_subscriptions')
        .select('id, status')
        .eq('provider_id', providerId)
        .in('status', ['active', 'past_due'])
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows

      if (existingSubscription) {
        return {
          success: false,
          error: 'Provider already has an active subscription',
          data: false
        };
      }

      // Check if provider profile is complete
      const { data: provider, error: providerError } = await supabase
        .from('provider_profiles')
        .select('id, verification_status, business_name')
        .eq('user_id', providerId)
        .single();

      if (providerError || !provider) {
        return {
          success: false,
          error: 'Provider profile not found or incomplete',
          data: false
        };
      }

      if (!provider.business_name) {
        return {
          success: false,
          error: 'Business name is required to subscribe',
          data: false
        };
      }

      return {
        success: true,
        data: true,
        message: 'Provider can subscribe'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async canSubscriptionBeUpgraded(subscriptionId: string, newPlanId: string): Promise<ApiResponse<boolean>> {
    try {
      // Get current subscription and plan
      const { data: subscription, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          id, status, plan_id,
          plan:subscription_plans!plan_id(*)
        `)
        .eq('id', subscriptionId)
        .single();

      if (error || !subscription) {
        return {
          success: false,
          error: 'Subscription not found',
          data: false
        };
      }

      if (!['active', 'past_due'].includes(subscription.status)) {
        return {
          success: false,
          error: 'Can only upgrade active subscriptions',
          data: false
        };
      }

      // Get target plan
      const { data: newPlan, error: planError } = await supabase
        .from('subscription_plans')
        .select('*')
        .eq('id', newPlanId)
        .single();

      if (planError || !newPlan) {
        return {
          success: false,
          error: 'Target plan not found',
          data: false
        };
      }

      if (!newPlan.active) {
        return {
          success: false,
          error: 'Target plan is not active',
          data: false
        };
      }

      // Can't "upgrade" to the same plan
      if (subscription.plan_id === newPlanId) {
        return {
          success: false,
          error: 'Cannot change to the same plan',
          data: false
        };
      }

      return {
        success: true,
        data: true,
        message: 'Subscription can be upgraded'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async canSubscriptionBeDowngraded(subscriptionId: string, newPlanId: string): Promise<ApiResponse<boolean>> {
    try {
      // Same validation as upgrade for now
      // In future, might add additional checks for data migration
      return await this.canSubscriptionBeUpgraded(subscriptionId, newPlanId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async canSubscriptionBeCancelled(subscriptionId: string): Promise<ApiResponse<boolean>> {
    try {
      const { data: subscription, error } = await supabase
        .from('provider_subscriptions')
        .select('id, status, cancelled_at')
        .eq('id', subscriptionId)
        .single();

      if (error || !subscription) {
        return {
          success: false,
          error: 'Subscription not found',
          data: false
        };
      }

      if (subscription.status === 'cancelled') {
        return {
          success: false,
          error: 'Subscription is already cancelled',
          data: false
        };
      }

      if (!['active', 'past_due', 'suspended'].includes(subscription.status)) {
        return {
          success: false,
          error: 'Cannot cancel subscription in current status',
          data: false
        };
      }

      return {
        success: true,
        data: true,
        message: 'Subscription can be cancelled'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  // Feature Limits
  async validateFeatureUsage(providerId: string, feature: string, requestedUsage: number): Promise<ApiResponse<boolean>> {
    try {
      // Get provider's subscription and features
      const { data: subscription, error } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .eq('provider_id', providerId)
        .eq('status', 'active')
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      // Default limits for free tier
      let limit = -1; // -1 = unlimited
      
      if (subscription?.plan) {
        switch (feature) {
          case 'listings':
            limit = subscription.plan.listing_limit;
            break;
          case 'images_per_listing':
            limit = subscription.plan.image_limit_per_listing;
            break;
          case 'boost_credits':
            limit = subscription.plan.boost_credits;
            break;
          default:
            return {
              success: false,
              error: `Unknown feature: ${feature}`,
              data: false
            };
        }
      } else {
        // Free tier limits
        switch (feature) {
          case 'listings':
            limit = 1;
            break;
          case 'images_per_listing':
            limit = 3;
            break;
          case 'boost_credits':
            limit = 0;
            break;
        }
      }

      const withinLimit = limit === -1 || requestedUsage <= limit;

      return {
        success: true,
        data: withinLimit,
        message: withinLimit 
          ? `Usage within limits (${requestedUsage}/${limit === -1 ? 'unlimited' : limit})`
          : `Usage exceeds limit (${requestedUsage}/${limit})`
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: false
      };
    }
  }

  async calculateFeatureOverage(providerId: string, feature: string, currentUsage: number): Promise<ApiResponse<number>> {
    try {
      const validation = await this.validateFeatureUsage(providerId, feature, currentUsage);
      
      if (!validation.success) {
        return {
          success: false,
          error: validation.error,
          data: 0
        };
      }

      // If within limits, no overage
      if (validation.data) {
        return {
          success: true,
          data: 0,
          message: 'No overage'
        };
      }

      // Get the actual limit to calculate overage
      const { data: subscription } = await supabase
        .from('provider_subscriptions')
        .select(`
          *,
          plan:subscription_plans(*)
        `)
        .eq('provider_id', providerId)
        .eq('status', 'active')
        .single();

      let limit = 1; // Default free tier limit
      
      if (subscription?.plan) {
        switch (feature) {
          case 'listings':
            limit = subscription.plan.listing_limit;
            break;
          case 'images_per_listing':
            limit = subscription.plan.image_limit_per_listing;
            break;
          case 'boost_credits':
            limit = subscription.plan.boost_credits;
            break;
        }
      }

      const overage = Math.max(0, currentUsage - limit);

      return {
        success: true,
        data: overage,
        message: `Overage: ${overage} units`
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: 0
      };
    }
  }
}
