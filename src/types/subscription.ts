export type SubscriptionStatus = 'active' | 'inactive' | 'cancelled' | 'suspended' | 'past_due';
export type BillingCycle = 'monthly' | 'yearly';
export type PaymentMethodType = 'card' | 'mobile_money' | 'bank_transfer';
export type TransactionStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled' | 'refunded';
export type TransactionType = 'subscription_payment' | 'setup_fee' | 'late_fee' | 'refund';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export interface SubscriptionPlan {
  id: string;
  name: string;
  slug: string;
  description: string;
  price_monthly: number;
  price_yearly?: number;
  currency: string;
  features: string[];
  listing_limit: number; // -1 for unlimited
  image_limit_per_listing: number;
  boost_credits: number;
  priority_support: boolean;
  analytics_access: boolean;
  verification_priority: boolean;
  active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProviderSubscription {
  id: string;
  provider_id: string;
  plan_id: string;
  status: SubscriptionStatus;
  billing_cycle: BillingCycle;
  current_period_start: string;
  current_period_end: string;
  trial_start?: string;
  trial_end?: string;
  cancelled_at?: string;
  cancellation_reason?: string;
  auto_renew: boolean;
  next_billing_date?: string;
  payment_method_id?: string;
  flutterwave_subscription_id?: string;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
  
  // Joined data
  plan?: SubscriptionPlan;
  payment_method?: PaymentMethod;
}

export interface PaymentMethod {
  id: string;
  provider_id: string;
  type: PaymentMethodType;
  provider_name: string; // 'flutterwave'
  external_id: string;
  is_default: boolean;
  card_last4?: string;
  card_brand?: string;
  mobile_number?: string;
  bank_name?: string;
  account_name?: string;
  expires_at?: string;
  metadata?: Record<string, any>;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PaymentTransaction {
  id: string;
  subscription_id: string;
  payment_method_id?: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  currency: string;
  description?: string;
  external_transaction_id?: string;
  external_reference?: string;
  gateway_response?: Record<string, any>;
  failure_reason?: string;
  failure_code?: string;
  processed_at?: string;
  refunded_at?: string;
  refund_reason?: string;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
  
  // Joined data
  subscription?: ProviderSubscription;
  payment_method?: PaymentMethod;
}

export interface SubscriptionInvoice {
  id: string;
  subscription_id: string;
  invoice_number: string;
  status: InvoiceStatus;
  subtotal: number;
  tax_amount: number;
  discount_amount: number;
  total_amount: number;
  currency: string;
  billing_period_start: string;
  billing_period_end: string;
  due_date: string;
  paid_at?: string;
  payment_transaction_id?: string;
  line_items: InvoiceLineItem[];
  billing_address?: BillingAddress;
  notes?: string;
  sent_at?: string;
  created_at: string;
  updated_at: string;
  
  // Joined data
  subscription?: ProviderSubscription;
  payment_transaction?: PaymentTransaction;
}

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  period_start?: string;
  period_end?: string;
}

export interface BillingAddress {
  name: string;
  company?: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state?: string;
  postal_code?: string;
  country: string;
  phone?: string;
  email?: string;
}

export interface PaymentWebhook {
  id: string;
  provider_name: string;
  event_type: string;
  event_id?: string;
  status: 'received' | 'processing' | 'processed' | 'failed' | 'ignored';
  payload: Record<string, any>;
  headers?: Record<string, any>;
  processed_at?: string;
  error_message?: string;
  retry_count: number;
  created_at: string;
}

// Request/Response types for API operations
export interface CreateSubscriptionRequest {
  provider_id: string;
  plan_id: string;
  billing_cycle: BillingCycle;
  payment_method_id?: string;
  trial_days?: number;
  auto_renew?: boolean;
}

export interface UpdateSubscriptionRequest {
  plan_id?: string;
  billing_cycle?: BillingCycle;
  auto_renew?: boolean;
  payment_method_id?: string;
}

export interface CancelSubscriptionRequest {
  reason?: string;
  immediate?: boolean; // Cancel immediately or at period end
}

export interface CreatePaymentMethodRequest {
  provider_id: string;
  type: PaymentMethodType;
  flutterwave_data: FlutterwavePaymentMethod;
  is_default?: boolean;
}

export interface FlutterwavePaymentMethod {
  card?: {
    token: string;
    last4: string;
    brand: string;
    expires_month: number;
    expires_year: number;
  };
  mobile_money?: {
    phone_number: string;
    provider: string; // MTN, Airtel, etc.
  };
  bank_transfer?: {
    account_number: string;
    bank_code: string;
    account_name: string;
  };
}

export interface ProcessPaymentRequest {
  subscription_id: string;
  amount: number;
  currency?: string;
  payment_method_id?: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface PaymentResult {
  success: boolean;
  transaction_id?: string;
  external_transaction_id?: string;
  status: TransactionStatus;
  amount?: number;
  currency?: string;
  gateway_response?: Record<string, any>;
  failure_reason?: string;
  failure_code?: string;
  redirect_url?: string; // For 3DS or mobile money redirects
}

// Subscription analytics and reporting
export interface SubscriptionMetrics {
  total_subscriptions: number;
  active_subscriptions: number;
  churned_subscriptions: number;
  monthly_recurring_revenue: number;
  annual_recurring_revenue: number;
  average_revenue_per_user: number;
  churn_rate: number;
  growth_rate: number;
  plan_distribution: Record<string, number>;
}

export interface PaymentMetrics {
  total_transactions: number;
  successful_transactions: number;
  failed_transactions: number;
  success_rate: number;
  total_revenue: number;
  average_transaction_value: number;
  payment_method_distribution: Record<PaymentMethodType, number>;
}

// Feature access control
export interface SubscriptionFeatures {
  listing_limit: number;
  image_limit_per_listing: number;
  boost_credits: number;
  priority_support: boolean;
  analytics_access: boolean;
  verification_priority: boolean;
  can_create_listing: boolean;
  can_upload_images: boolean;
  can_boost_listing: boolean;
  can_access_analytics: boolean;
}

// Webhook event types
export type FlutterwaveWebhookEvent = 
  | 'charge.completed' 
  | 'charge.failed'
  | 'subscription.created'
  | 'subscription.cancelled'
  | 'subscription.charged'
  | 'subscription.failed';

export interface FlutterwaveWebhookPayload {
  event: FlutterwaveWebhookEvent;
  data: {
    id: string;
    tx_ref: string;
    flw_ref: string;
    amount: number;
    currency: string;
    status: string;
    customer: {
      id: string;
      name: string;
      email: string;
      phone_number: string;
    };
    created_at: string;
    [key: string]: any;
  };
}

// Error types
export class SubscriptionError extends Error {
  code: string;
  details?: Record<string, any>;
  
  constructor(message: string, code: string, details?: Record<string, any>) {
    super(message);
    this.name = 'SubscriptionError';
    this.code = code;
    this.details = details;
  }
}

export class PaymentError extends Error {
  code: string;
  transaction_id?: string;
  details?: Record<string, any>;
  
  constructor(message: string, code: string, transaction_id?: string, details?: Record<string, any>) {
    super(message);
    this.name = 'PaymentError';
    this.code = code;
    this.transaction_id = transaction_id;
    this.details = details;
  }
}