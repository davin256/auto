import { IPaymentMethodService } from '@/src/interfaces/ISubscriptionService';
import { ApiResponse } from '@/src/types/models';
import { PaymentMethod, PaymentResult, CreatePaymentMethodRequest } from '@/src/types/subscription';
import { supabase } from '@/src/services/supabase';
import { FlutterwaveService } from './FlutterwaveService';

export class PaymentMethodService implements IPaymentMethodService {
  private flutterwaveService: FlutterwaveService;

  constructor() {
    this.flutterwaveService = new FlutterwaveService();
  }

  async createPaymentMethod(providerId: string, paymentData: any): Promise<ApiResponse<PaymentMethod>> {
    try {
      // Validate provider
      const { data: provider, error: providerError } = await supabase
        .from('users')
        .select('id, email, full_name, phone_number')
        .eq('id', providerId)
        .eq('role', 'provider')
        .single();

      if (providerError || !provider) {
        throw new Error('Provider not found');
      }

      // Process payment method with Flutterwave
      let flutterwaveData;
      if (paymentData.type === 'card') {
        // For card tokenization
        flutterwaveData = {
          type: 'card',
          token: paymentData.card_token,
          last4: paymentData.card_details.last4,
          brand: paymentData.card_details.brand,
          expires_month: paymentData.card_details.exp_month,
          expires_year: paymentData.card_details.exp_year
        };
      } else if (paymentData.type === 'mobile_money') {
        flutterwaveData = {
          type: 'mobile_money',
          phone_number: paymentData.phone_number,
          provider: paymentData.network
        };
      } else if (paymentData.type === 'bank_transfer') {
        flutterwaveData = {
          type: 'bank_transfer',
          account_number: paymentData.account_number,
          bank_code: paymentData.bank_code,
          account_name: paymentData.account_name
        };
      }

      // Create payment method record
      const paymentMethodData = {
        provider_id: providerId,
        type: paymentData.type,
        provider_name: 'flutterwave',
        external_id: paymentData.external_id || `pm_${Date.now()}`,
        is_default: paymentData.is_default || false,
        card_last4: paymentData.type === 'card' ? paymentData.card_details?.last4 : null,
        card_brand: paymentData.type === 'card' ? paymentData.card_details?.brand : null,
        mobile_number: paymentData.type === 'mobile_money' ? paymentData.phone_number : null,
        bank_name: paymentData.type === 'bank_transfer' ? paymentData.bank_name : null,
        account_name: paymentData.type === 'bank_transfer' ? paymentData.account_name : null,
        expires_at: paymentData.type === 'card' && paymentData.card_details 
          ? new Date(paymentData.card_details.exp_year, paymentData.card_details.exp_month - 1).toISOString()
          : null,
        metadata: flutterwaveData,
        active: true
      };

      // If this is set as default, unset other defaults first
      if (paymentMethodData.is_default) {
        await supabase
          .from('payment_methods')
          .update({ is_default: false })
          .eq('provider_id', providerId);
      }

      const { data, error } = await supabase
        .from('payment_methods')
        .insert(paymentMethodData)
        .select()
        .single();

      if (error) throw error;

      return {
        success: true,
        data,
        message: 'Payment method created successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getPaymentMethod(paymentMethodId: string): Promise<ApiResponse<PaymentMethod>> {
    try {
      const { data, error } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('id', paymentMethodId)
        .eq('active', true)
        .single();

      if (error) throw error;
      if (!data) throw new Error('Payment method not found');

      return {
        success: true,
        data,
        message: 'Payment method retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getProviderPaymentMethods(providerId: string): Promise<ApiResponse<PaymentMethod[]>> {
    try {
      const { data, error } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('provider_id', providerId)
        .eq('active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Payment methods retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  async updatePaymentMethod(paymentMethodId: string, updates: Partial<PaymentMethod>): Promise<ApiResponse<PaymentMethod>> {
    try {
      // Remove non-updatable fields
      const allowedUpdates = {
        is_default: updates.is_default,
        active: updates.active,
        metadata: updates.metadata
      };

      // Filter out undefined values
      const updateData = Object.fromEntries(
        Object.entries(allowedUpdates).filter(([_, value]) => value !== undefined)
      );

      if (Object.keys(updateData).length === 0) {
        throw new Error('No valid updates provided');
      }

      // If setting as default, unset others first
      if (updateData.is_default) {
        const { data: currentMethod } = await supabase
          .from('payment_methods')
          .select('provider_id')
          .eq('id', paymentMethodId)
          .single();

        if (currentMethod) {
          await supabase
            .from('payment_methods')
            .update({ is_default: false })
            .eq('provider_id', currentMethod.provider_id);
        }
      }

      const { data, error } = await supabase
        .from('payment_methods')
        .update(updateData)
        .eq('id', paymentMethodId)
        .select()
        .single();

      if (error) throw error;

      return {
        success: true,
        data,
        message: 'Payment method updated successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async deletePaymentMethod(paymentMethodId: string): Promise<ApiResponse<void>> {
    try {
      // Soft delete by setting active to false
      const { error } = await supabase
        .from('payment_methods')
        .update({ active: false })
        .eq('id', paymentMethodId);

      if (error) throw error;

      return {
        success: true,
        data: undefined,
        message: 'Payment method deleted successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async setDefaultPaymentMethod(providerId: string, paymentMethodId: string): Promise<ApiResponse<PaymentMethod>> {
    try {
      // Verify payment method belongs to provider
      const { data: paymentMethod, error: methodError } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('id', paymentMethodId)
        .eq('provider_id', providerId)
        .eq('active', true)
        .single();

      if (methodError || !paymentMethod) {
        throw new Error('Payment method not found or access denied');
      }

      // Unset all other defaults for this provider
      await supabase
        .from('payment_methods')
        .update({ is_default: false })
        .eq('provider_id', providerId);

      // Set this one as default
      const { data, error } = await supabase
        .from('payment_methods')
        .update({ is_default: true })
        .eq('id', paymentMethodId)
        .select()
        .single();

      if (error) throw error;

      return {
        success: true,
        data,
        message: 'Default payment method updated successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async validatePaymentMethod(paymentMethodId: string): Promise<ApiResponse<boolean>> {
    try {
      const { data: paymentMethod, error } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('id', paymentMethodId)
        .eq('active', true)
        .single();

      if (error || !paymentMethod) {
        return {
          success: true,
          data: false,
          message: 'Payment method not found or inactive'
        };
      }

      // Check expiration for cards
      if (paymentMethod.type === 'card' && paymentMethod.expires_at) {
        const now = new Date();
        const expiryDate = new Date(paymentMethod.expires_at);
        
        if (expiryDate < now) {
          return {
            success: true,
            data: false,
            message: 'Payment method has expired'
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

  async testPaymentMethod(paymentMethodId: string, amount: number): Promise<ApiResponse<PaymentResult>> {
    try {
      // Get payment method details
      const methodResult = await this.getPaymentMethod(paymentMethodId);
      if (!methodResult.success) {
        const msg = typeof methodResult.error === 'string'
          ? methodResult.error
          : methodResult.error?.message || 'Payment method not found';
        throw new Error(msg);
      }

      const paymentMethod = methodResult.data!;

      // Create test transaction (usually a small amount like 1.00)
      const testAmount = Math.min(amount, 100); // Limit test amount

      // Process test payment with Flutterwave
      const testPaymentData = {
        transaction_id: `test_${paymentMethodId}_${Date.now()}`,
        amount: testAmount,
        currency: 'UGX',
        payment_method_id: paymentMethodId,
        description: 'Payment method verification'
      };

      let paymentResult;
      if (paymentMethod.type === 'card') {
        paymentResult = await this.flutterwaveService.processCardPayment(testPaymentData);
      } else if (paymentMethod.type === 'mobile_money') {
        paymentResult = await this.flutterwaveService.processMobileMoneyPayment(testPaymentData);
      } else {
        throw new Error('Unsupported payment method type for testing');
      }

      if (!paymentResult.success) {
        return {
          success: true,
          data: {
            success: false,
            status: 'failed',
            failure_reason: typeof paymentResult.error === 'string'
              ? paymentResult.error
              : paymentResult.error?.message,
          },
          message: 'Payment method test failed'
        };
      }

      // If successful, immediately refund the test amount
      if (paymentResult.data?.transaction_id) {
        try {
          await this.flutterwaveService.refundTransaction(
            paymentResult.data.transaction_id, 
            testAmount
          );
        } catch (refundError) {
          console.error('Test payment refund failed:', refundError);
          // Don't fail the validation if refund fails
        }
      }

      return {
        success: true,
        data: {
          success: true,
          status: 'completed',
          transaction_id: paymentResult.data?.transaction_id,
          amount: testAmount,
          currency: 'UGX'
        },
        message: 'Payment method test successful'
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

  // Helper methods
  async getDefaultPaymentMethod(providerId: string): Promise<ApiResponse<PaymentMethod | null>> {
    try {
      const { data, error } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('provider_id', providerId)
        .eq('is_default', true)
        .eq('active', true)
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows

      return {
        success: true,
        data: data || null,
        message: data ? 'Default payment method found' : 'No default payment method'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async countProviderPaymentMethods(providerId: string): Promise<ApiResponse<number>> {
    try {
      const { count, error } = await supabase
        .from('payment_methods')
        .select('*', { count: 'exact', head: true })
        .eq('provider_id', providerId)
        .eq('active', true);

      if (error) throw error;

      return {
        success: true,
        data: count || 0,
        message: `Provider has ${count || 0} active payment methods`
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: 0
      };
    }
  }

  async getFinancialSummary(userId: string): Promise<ApiResponse<any>> {
    try {
      // Simple financial summary - you can enhance this based on your needs
      const { data: subscriptions, error } = await supabase
        .from('provider_subscriptions')
        .select('*, plan:subscription_plans(*)')
        .eq('provider_id', userId)
        .eq('status', 'active');

      if (error) throw error;

      const summary = {
        totalEarnings: 0,
        thisMonth: 0,
        lastMonth: 0,
        growth: 0,
        activeSubscriptions: subscriptions?.length || 0
      };

      return {
        success: true,
        data: summary,
        message: 'Financial summary retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }
}
