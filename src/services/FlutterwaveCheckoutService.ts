import { Platform } from 'react-native';
import * as Linking from 'expo-linking';

export interface CreatePaymentLinkRequest {
  txRef: string;
  amount: number;
  currency: string;
  redirectUrl?: string;
  customer: {
    email: string;
    name: string;
    phone_number?: string;
  };
  meta?: Record<string, any>;
  customizations?: {
    title?: string;
    description?: string;
    logo?: string;
  };
}

export interface CreatePaymentLinkResponse {
  link: string;
  txRef: string;
}

export interface VerifyPaymentResponse {
  success: boolean;
  status: 'successful' | 'failed' | 'cancelled' | 'pending';
  amount: number;
  currency: string;
  txRef: string;
  transactionId?: string;
  processor_response?: string;
}

// Development configuration
const FLUTTERWAVE_CONFIG = {
  publicKey: __DEV__ ? 'FLWPUBK_TEST-SANDBOXDEMOKEY-X' : process.env.EXPO_PUBLIC_FLUTTERWAVE_PUBLIC_KEY,
  baseUrl: 'https://api.flutterwave.com/v3',
  // Use development backend URL for testing
  backendUrl: __DEV__ ? 'https://your-dev-api.com/api' : process.env.EXPO_PUBLIC_API_BASE_URL
};

function ensureRedirectUrl(path: string = '/payment-success'): string {
  try {
    return Linking.createURL(path);
  } catch {
    return Platform.select({ web: window.location.origin + path, default: `exp://localhost:19000${path}` }) as string;
  }
}

export const FlutterwaveCheckoutService = {
  async createPaymentLink(input: CreatePaymentLinkRequest): Promise<CreatePaymentLinkResponse> {
    const redirectUrl = input.redirectUrl || ensureRedirectUrl('/payment-success');

    // In development, use Flutterwave Standard (hosted checkout) directly
    if (__DEV__) {
      const paymentUrl = new URL('https://checkout.flutterwave.com/v3/hosted/pay');
      paymentUrl.searchParams.set('public_key', FLUTTERWAVE_CONFIG.publicKey!);
      paymentUrl.searchParams.set('tx_ref', input.txRef);
      paymentUrl.searchParams.set('amount', input.amount.toString());
      paymentUrl.searchParams.set('currency', input.currency);
      paymentUrl.searchParams.set('redirect_url', redirectUrl);
      paymentUrl.searchParams.set('customer[email]', input.customer.email);
      paymentUrl.searchParams.set('customer[name]', input.customer.name);

      if (input.customer.phone_number) {
        paymentUrl.searchParams.set('customer[phonenumber]', input.customer.phone_number);
      }

      // Add metadata
      if (input.meta) {
        Object.entries(input.meta).forEach(([key, value]) => {
          paymentUrl.searchParams.set(`meta[${key}]`, String(value));
        });
      }

      // Add customizations
      if (input.customizations?.title) {
        paymentUrl.searchParams.set('customizations[title]', input.customizations.title);
      }
      if (input.customizations?.description) {
        paymentUrl.searchParams.set('customizations[description]', input.customizations.description);
      }

      return { link: paymentUrl.toString(), txRef: input.txRef };
    }

    // Production: Use your backend API
    const backendUrl = FLUTTERWAVE_CONFIG.backendUrl;
    if (!backendUrl) {
      throw new Error('Missing backend API URL for production');
    }

    const res = await fetch(`${backendUrl}/payments/flutterwave/create-link`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tx_ref: input.txRef,
        amount: input.amount,
        currency: input.currency,
        redirect_url: redirectUrl,
        customer: input.customer,
        meta: input.meta || {},
        customizations: {
          title: input.customizations?.title || 'Auto Swift Payment',
          description: input.customizations?.description || 'Checkout',
          logo: input.customizations?.logo || undefined,
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Failed to create payment link (${res.status}): ${errText}`);
    }

    const json = await res.json();
    if (!json?.link) {
      throw new Error('Invalid response from payment initializer');
    }
    return { link: json.link, txRef: json.txRef || input.txRef };
  },

  async verifyPayment(txRef: string, transactionId?: string): Promise<VerifyPaymentResponse> {
    try {
      // In development, simulate verification with more realistic responses
      if (__DEV__) {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

        // Simulate different outcomes based on transaction reference
        const rand = Math.random();
        if (txRef.includes('fail')) {
          return {
            success: false,
            status: 'failed',
            amount: 0,
            currency: 'USD',
            txRef,
            processor_response: 'Transaction failed due to insufficient funds'
          };
        } else if (txRef.includes('cancel')) {
          return {
            success: false,
            status: 'cancelled',
            amount: 0,
            currency: 'USD',
            txRef,
            processor_response: 'Transaction was cancelled by user'
          };
        } else {
          // 85% success rate for normal transactions
          const isSuccessful = rand > 0.15;
          return {
            success: isSuccessful,
            status: isSuccessful ? 'successful' : 'failed',
            amount: isSuccessful ? 14.00 : 0,
            currency: 'USD',
            txRef,
            transactionId: `flw_tx_${Date.now()}`,
            processor_response: isSuccessful ? 'Transaction successful' : 'Transaction declined by bank'
          };
        }
      }

      // Production: Call your backend to verify with Flutterwave
      const backendUrl = FLUTTERWAVE_CONFIG.backendUrl;
      if (!backendUrl) {
        throw new Error('Missing backend API URL for production');
      }

      const res = await fetch(`${backendUrl}/payments/flutterwave/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ txRef, transactionId }),
      });

      if (!res.ok) {
        throw new Error(`Verification failed (${res.status})`);
      }

      const result = await res.json();
      return {
        success: result.status === 'successful',
        status: result.status,
        amount: result.amount || 0,
        currency: result.currency || 'USD',
        txRef: result.tx_ref || txRef,
        transactionId: result.id,
        processor_response: result.processor_response
      };
    } catch (error: any) {
      console.error('Payment verification error:', error);
      return {
        success: false,
        status: 'failed',
        amount: 0,
        currency: 'USD',
        txRef,
        processor_response: `Verification error: ${error.message}`
      };
    }
  },

  // Helper method to parse redirect URL parameters
  parseRedirectResponse(url: string): { status?: string; txRef?: string; transactionId?: string } {
    try {
      const parsed = new URL(url);
      return {
        status: parsed.searchParams.get('status') || undefined,
        txRef: parsed.searchParams.get('tx_ref') || undefined,
        transactionId: parsed.searchParams.get('transaction_id') || undefined
      };
    } catch (error: any) {
      console.error('Error parsing redirect URL:', error);
      return {};
    }
  }
};
