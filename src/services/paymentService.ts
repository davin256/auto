import { FlutterwaveCheckoutService } from './FlutterwaveCheckoutService';
import type { Transaction } from '@/src/types/enhancedModels';
import type { ApiResponse } from '@/src/types/models';

type ProcessPaymentInput = {
  userId: string;
  amount: number;
  currency: string;
  type: 'subscription' | 'boost' | 'featured_listing' | 'registration_fee';
  description: string;
  customer: { email: string; name: string; phone_number?: string };
  metadata?: Record<string, any>;
};

class PaymentService {
  // Creates a hosted checkout link for Flutterwave; returns a pending Transaction-like object
  async processPayment(input: ProcessPaymentInput): Promise<ApiResponse<Transaction & { checkoutUrl: string }>> {
    try {
      const txRef = `${input.type}_${input.userId}_${Date.now()}`;
      const linkRes = await FlutterwaveCheckoutService.createPaymentLink({
        txRef,
        amount: input.amount,
        currency: input.currency,
        customer: input.customer,
        meta: {
          user_id: input.userId,
          type: input.type,
          description: input.description,
          ...(input.metadata || {}),
        },
        customizations: { title: 'Auto Swift Payment', description: input.description },
      });

      const tx: Transaction & { checkoutUrl: string } = {
        id: txRef,
        provider_id: input.userId,
        type: input.type,
        amount: input.amount,
        currency: input.currency,
        status: 'pending',
        payment_method: 'flutterwave_hosted',
        description: input.description,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        checkoutUrl: linkRes.link,
      } as any;

      return { success: true, data: tx };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Failed to initialize payment' } };
    }
  }

  async verifyPayment(txRef: string, transactionId?: string): Promise<ApiResponse<{ status: string; amount: number; currency: string }>> {
    try {
      const res = await FlutterwaveCheckoutService.verifyPayment(txRef, transactionId);
      return {
        success: res.success,
        data: { status: res.status, amount: res.amount, currency: res.currency },
        message: res.processor_response,
      };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Verification failed' } };
    }
  }
}

export const paymentService = new PaymentService();

