import { IFlutterwaveService } from '@/src/interfaces/ISubscriptionService';
import { ApiResponse } from '@/src/types/models';
import { 
  FlutterwaveWebhookEvent, 
  FlutterwaveWebhookPayload,
  PaymentError 
} from '@/src/types/subscription';

interface FlutterwaveConfig {
  publicKey: string;
  secretKey: string;
  webhookSecret: string;
  baseUrl: string;
}

export class FlutterwaveService implements IFlutterwaveService {
  private config: FlutterwaveConfig;

  constructor() {
    this.config = {
      publicKey: process.env.EXPO_PUBLIC_FLUTTERWAVE_PUBLIC_KEY || '',
      secretKey: process.env.FLUTTERWAVE_SECRET_KEY || '',
      webhookSecret: process.env.FLUTTERWAVE_WEBHOOK_SECRET || '',
      baseUrl: 'https://api.flutterwave.com/v3'
    };
  }

  private getHeaders(): Record<string, string> {
    return {
      'Authorization': `Bearer ${this.config.secretKey}`,
      'Content-Type': 'application/json'
    };
  }

  private async makeRequest(endpoint: string, method: string = 'GET', data?: any): Promise<any> {
    try {
      const url = `${this.config.baseUrl}${endpoint}`;
      const options: RequestInit = {
        method,
        headers: this.getHeaders(),
        ...(data && { body: JSON.stringify(data) })
      };

      const response = await fetch(url, options);
      const result = await response.json();

      if (!response.ok) {
        throw new PaymentError(
          result.message || 'Flutterwave API error',
          'FLUTTERWAVE_API_ERROR',
          undefined,
          result
        );
      }

      return result;
    } catch (error: any) {
      if (error instanceof PaymentError) throw error;
      
      throw new PaymentError(
        `Network error: ${error.message}`,
        'NETWORK_ERROR',
        undefined,
        { originalError: error.message }
      );
    }
  }

  // Customer Management
  async createCustomer(providerData: any): Promise<ApiResponse<any>> {
    try {
      const customerData = {
        email: providerData.email,
        name: providerData.full_name,
        phone_number: providerData.phone_number,
        meta: {
          provider_id: providerData.id,
          user_type: 'provider'
        }
      };

      const result = await this.makeRequest('/customers', 'POST', customerData);

      return {
        success: true,
        data: result.data,
        message: 'Customer created successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Payment Plan Management
  async createPaymentPlan(planData: any): Promise<ApiResponse<any>> {
    try {
      const paymentPlanData = {
        amount: planData.amount,
        name: planData.name,
        interval: planData.billing_cycle, // 'monthly' or 'yearly'
        duration: planData.duration || (planData.billing_cycle === 'monthly' ? 12 : 1),
        currency: planData.currency || 'UGX'
      };

      const result = await this.makeRequest('/payment-plans', 'POST', paymentPlanData);

      return {
        success: true,
        data: result.data,
        message: 'Payment plan created successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Payment Processing
  async processCardPayment(paymentData: any): Promise<ApiResponse<any>> {
    try {
      const chargeData = {
        tx_ref: `sub_${paymentData.transaction_id}_${Date.now()}`,
        amount: paymentData.amount,
        currency: paymentData.currency || 'UGX',
        email: paymentData.email,
        phone_number: paymentData.phone_number,
        name: paymentData.name,
        card: paymentData.card_details,
        enckey: this.config.publicKey,
        meta: {
          transaction_id: paymentData.transaction_id,
          subscription_id: paymentData.subscription_id,
          ...paymentData.metadata
        },
        redirect_url: paymentData.redirect_url || 'https://autoswift.app/payment-callback',
        customizations: {
          title: 'Auto Swift Subscription Payment',
          description: paymentData.description || 'Subscription payment',
          logo: 'https://autoswift.app/logo.png'
        }
      };

      const result = await this.makeRequest('/charges?type=card', 'POST', chargeData);

      return {
        success: result.status === 'success',
        data: {
          transaction_id: result.data?.id,
          flw_ref: result.data?.flw_ref,
          tx_ref: result.data?.tx_ref,
          status: result.data?.status,
          amount: result.data?.amount,
          currency: result.data?.currency,
          charge_type: result.data?.charge_type,
          redirect_url: result.data?.link
        },
        message: result.message
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async processMobileMoneyPayment(paymentData: any): Promise<ApiResponse<any>> {
    try {
      const chargeData = {
        tx_ref: `sub_mm_${paymentData.transaction_id}_${Date.now()}`,
        amount: paymentData.amount,
        currency: paymentData.currency || 'UGX',
        email: paymentData.email,
        phone_number: paymentData.phone_number,
        name: paymentData.name,
        type: 'mobile_money_uganda',
        network: paymentData.network, // MTN or AIRTEL
        voucher: paymentData.voucher,
        meta: {
          transaction_id: paymentData.transaction_id,
          subscription_id: paymentData.subscription_id,
          ...paymentData.metadata
        },
        customizations: {
          title: 'Auto Swift Subscription Payment',
          description: paymentData.description || 'Subscription payment'
        }
      };

      const result = await this.makeRequest('/charges?type=mobile_money_uganda', 'POST', chargeData);

      return {
        success: result.status === 'success',
        data: {
          transaction_id: result.data?.id,
          flw_ref: result.data?.flw_ref,
          tx_ref: result.data?.tx_ref,
          status: result.data?.status,
          amount: result.data?.amount,
          currency: result.data?.currency
        },
        message: result.message
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async processBankTransfer(paymentData: any): Promise<ApiResponse<any>> {
    try {
      const chargeData = {
        tx_ref: `sub_bt_${paymentData.transaction_id}_${Date.now()}`,
        amount: paymentData.amount,
        currency: paymentData.currency || 'UGX',
        email: paymentData.email,
        phone_number: paymentData.phone_number,
        name: paymentData.name,
        type: 'bank_transfer',
        country: 'UG',
        meta: {
          transaction_id: paymentData.transaction_id,
          subscription_id: paymentData.subscription_id,
          ...paymentData.metadata
        }
      };

      const result = await this.makeRequest('/charges?type=bank_transfer', 'POST', chargeData);

      return {
        success: result.status === 'success',
        data: result.data,
        message: result.message
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Transaction Management
  async verifyTransaction(transactionId: string): Promise<ApiResponse<any>> {
    try {
      const result = await this.makeRequest(`/transactions/${transactionId}/verify`);

      return {
        success: result.status === 'success',
        data: result.data,
        message: result.message
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async refundTransaction(transactionId: string, amount?: number): Promise<ApiResponse<any>> {
    try {
      const refundData = {
        amount: amount
      };

      const result = await this.makeRequest(`/transactions/${transactionId}/refund`, 'POST', refundData);

      return {
        success: result.status === 'success',
        data: result.data,
        message: result.message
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
  async createSubscription(subscriptionData: any): Promise<ApiResponse<any>> {
    try {
      // First create or get payment plan
      const planResult = await this.createPaymentPlan({
        name: `${subscriptionData.plan_name} - ${subscriptionData.billing_cycle}`,
        amount: subscriptionData.amount,
        billing_cycle: subscriptionData.billing_cycle,
        currency: subscriptionData.currency
      });

      if (!planResult.success) {
        throw new PaymentError('Failed to create payment plan', 'PLAN_CREATION_FAILED');
      }

      const subscriptionPayload = {
        customer: subscriptionData.provider_id,
        plan: planResult.data.id,
        start_date: new Date().toISOString(),
        meta: {
          provider_id: subscriptionData.provider_id,
          plan_id: subscriptionData.plan_id,
          billing_cycle: subscriptionData.billing_cycle
        }
      };

      const result = await this.makeRequest('/subscriptions', 'POST', subscriptionPayload);

      return {
        success: true,
        data: {
          subscription_id: result.data.id,
          status: result.data.status,
          plan_id: planResult.data.id,
          customer_id: result.data.customer,
          next_payment_date: result.data.next_payment_date
        },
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

  async cancelSubscription(subscriptionId: string): Promise<ApiResponse<any>> {
    try {
      const result = await this.makeRequest(`/subscriptions/${subscriptionId}/cancel`, 'PUT');

      return {
        success: result.status === 'success',
        data: result.data,
        message: 'Subscription cancelled successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateSubscription(subscriptionId: string, updates: any): Promise<ApiResponse<any>> {
    try {
      const result = await this.makeRequest(`/subscriptions/${subscriptionId}`, 'PUT', updates);

      return {
        success: result.status === 'success',
        data: result.data,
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

  // Webhook Handling
  async handleWebhook(eventType: string, payload: any): Promise<ApiResponse<void>> {
    try {
      // Process different webhook events
      switch (eventType) {
        case 'charge.completed':
          await this.handleChargeCompleted(payload);
          break;
        case 'charge.failed':
          await this.handleChargeFailed(payload);
          break;
        case 'subscription.created':
          await this.handleSubscriptionCreated(payload);
          break;
        case 'subscription.cancelled':
          await this.handleSubscriptionCancelled(payload);
          break;
        case 'subscription.charged':
          await this.handleSubscriptionCharged(payload);
          break;
        case 'subscription.failed':
          await this.handleSubscriptionFailed(payload);
          break;
        default:
          console.warn(`Unhandled webhook event: ${eventType}`);
      }

      return {
        success: true,
        data: undefined,
        message: 'Webhook processed successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async validateWebhookSignature(payload: string, signature: string): Promise<boolean> {
    try {
      const crypto = require('crypto');
      const hash = crypto
        .createHmac('sha256', this.config.webhookSecret)
        .update(payload)
        .digest('hex');

      return hash === signature;
    } catch (error) {
      console.error('Webhook signature validation error:', error);
      return false;
    }
  }

  // Private webhook handlers
  private async handleChargeCompleted(payload: FlutterwaveWebhookPayload): Promise<void> {
    // Update payment transaction status
    const { supabase } = await import('@services/supabase');
    
    await supabase
      .from('payment_transactions')
      .update({
        status: 'completed',
        external_transaction_id: payload.data.flw_ref,
        external_reference: payload.data.tx_ref,
        processed_at: new Date().toISOString(),
        gateway_response: payload.data
      })
      .eq('external_reference', payload.data.tx_ref);
  }

  private async handleChargeFailed(payload: FlutterwaveWebhookPayload): Promise<void> {
    const { supabase } = await import('@services/supabase');
    
    await supabase
      .from('payment_transactions')
      .update({
        status: 'failed',
        external_transaction_id: payload.data.flw_ref,
        external_reference: payload.data.tx_ref,
        failure_reason: payload.data.processor_response || 'Payment failed',
        gateway_response: payload.data
      })
      .eq('external_reference', payload.data.tx_ref);
  }

  private async handleSubscriptionCreated(payload: FlutterwaveWebhookPayload): Promise<void> {
    // Handle subscription creation webhook
    console.log('Subscription created webhook received:', payload);
  }

  private async handleSubscriptionCancelled(payload: FlutterwaveWebhookPayload): Promise<void> {
    // Handle subscription cancellation webhook
    console.log('Subscription cancelled webhook received:', payload);
  }

  private async handleSubscriptionCharged(payload: FlutterwaveWebhookPayload): Promise<void> {
    // Handle successful subscription charge
    console.log('Subscription charged webhook received:', payload);
  }

  private async handleSubscriptionFailed(payload: FlutterwaveWebhookPayload): Promise<void> {
    // Handle failed subscription charge
    console.log('Subscription payment failed webhook received:', payload);
  }
}
