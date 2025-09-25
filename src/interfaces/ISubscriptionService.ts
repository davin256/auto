import {
  SubscriptionPlan,
  ProviderSubscription,
  PaymentMethod,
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
  TransactionStatus
} from '@/src/types/subscription';
import { ApiResponse } from '@/src/types/models';

export interface ISubscriptionService {
  // Subscription Plan Management
  getPlans(): Promise<ApiResponse<SubscriptionPlan[]>>;
  getPlan(planId: string): Promise<ApiResponse<SubscriptionPlan>>;
  getPlanBySlug(slug: string): Promise<ApiResponse<SubscriptionPlan>>;
  
  // Subscription Management
  createSubscription(request: CreateSubscriptionRequest): Promise<ApiResponse<ProviderSubscription>>;
  getSubscription(subscriptionId: string): Promise<ApiResponse<ProviderSubscription>>;
  getProviderSubscription(providerId: string): Promise<ApiResponse<ProviderSubscription | null>>;
  updateSubscription(subscriptionId: string, updates: UpdateSubscriptionRequest): Promise<ApiResponse<ProviderSubscription>>;
  cancelSubscription(subscriptionId: string, request: CancelSubscriptionRequest): Promise<ApiResponse<ProviderSubscription>>;
  reactivateSubscription(subscriptionId: string): Promise<ApiResponse<ProviderSubscription>>;
  
  // Billing and Payments
  processPayment(request: ProcessPaymentRequest): Promise<ApiResponse<PaymentResult>>;
  retryFailedPayment(transactionId: string): Promise<ApiResponse<PaymentResult>>;
  refundPayment(transactionId: string, reason?: string): Promise<ApiResponse<PaymentResult>>;
  
  // Invoice Management
  generateInvoice(subscriptionId: string): Promise<ApiResponse<SubscriptionInvoice>>;
  getInvoice(invoiceId: string): Promise<ApiResponse<SubscriptionInvoice>>;
  getSubscriptionInvoices(subscriptionId: string): Promise<ApiResponse<SubscriptionInvoice[]>>;
  getProviderInvoices(providerId: string, limit?: number, offset?: number): Promise<ApiResponse<SubscriptionInvoice[]>>;
  markInvoicePaid(invoiceId: string, transactionId: string): Promise<ApiResponse<SubscriptionInvoice>>;
  
  // Transaction History
  getTransaction(transactionId: string): Promise<ApiResponse<PaymentTransaction>>;
  getSubscriptionTransactions(subscriptionId: string): Promise<ApiResponse<PaymentTransaction[]>>;
  getProviderTransactions(providerId: string, limit?: number, offset?: number): Promise<ApiResponse<PaymentTransaction[]>>;
  
  // Feature Access Control
  getProviderFeatures(providerId: string): Promise<ApiResponse<SubscriptionFeatures>>;
  canProviderAccessFeature(providerId: string, feature: keyof SubscriptionFeatures): Promise<ApiResponse<boolean>>;
  enforceFeatureLimit(providerId: string, feature: string, currentUsage: number): Promise<ApiResponse<boolean>>;
  
  // Subscription Lifecycle
  checkTrialExpiration(subscriptionId: string): Promise<ApiResponse<boolean>>;
  processSubscriptionRenewal(subscriptionId: string): Promise<ApiResponse<ProviderSubscription>>;
  handleFailedPayment(transactionId: string): Promise<ApiResponse<void>>;
  suspendSubscription(subscriptionId: string, reason: string): Promise<ApiResponse<ProviderSubscription>>;
  
  // Analytics and Reporting
  getSubscriptionMetrics(providerId?: string): Promise<ApiResponse<SubscriptionMetrics>>;
  getPaymentMetrics(providerId?: string): Promise<ApiResponse<PaymentMetrics>>;
  generateSubscriptionReport(providerId: string, startDate: string, endDate: string): Promise<ApiResponse<any>>;
  
  // Webhook Processing
  processWebhook(provider: string, eventType: string, payload: any): Promise<ApiResponse<void>>;
  verifyWebhookSignature(provider: string, payload: string, signature: string): Promise<boolean>;
}

export interface IPaymentMethodService {
  // Payment Method Management
  createPaymentMethod(providerId: string, paymentData: any): Promise<ApiResponse<PaymentMethod>>;
  getPaymentMethod(paymentMethodId: string): Promise<ApiResponse<PaymentMethod>>;
  getProviderPaymentMethods(providerId: string): Promise<ApiResponse<PaymentMethod[]>>;
  updatePaymentMethod(paymentMethodId: string, updates: Partial<PaymentMethod>): Promise<ApiResponse<PaymentMethod>>;
  deletePaymentMethod(paymentMethodId: string): Promise<ApiResponse<void>>;
  setDefaultPaymentMethod(providerId: string, paymentMethodId: string): Promise<ApiResponse<PaymentMethod>>;
  
  // Payment Method Validation
  validatePaymentMethod(paymentMethodId: string): Promise<ApiResponse<boolean>>;
  testPaymentMethod(paymentMethodId: string, amount: number): Promise<ApiResponse<PaymentResult>>;
}

export interface IFlutterwaveService {
  // Flutterwave Integration
  createCustomer(providerData: any): Promise<ApiResponse<any>>;
  createPaymentPlan(planData: any): Promise<ApiResponse<any>>;
  processCardPayment(paymentData: any): Promise<ApiResponse<any>>;
  processMobileMoneyPayment(paymentData: any): Promise<ApiResponse<any>>;
  processBankTransfer(paymentData: any): Promise<ApiResponse<any>>;
  verifyTransaction(transactionId: string): Promise<ApiResponse<any>>;
  refundTransaction(transactionId: string, amount?: number): Promise<ApiResponse<any>>;
  
  // Subscription Management via Flutterwave
  createSubscription(subscriptionData: any): Promise<ApiResponse<any>>;
  cancelSubscription(subscriptionId: string): Promise<ApiResponse<any>>;
  updateSubscription(subscriptionId: string, updates: any): Promise<ApiResponse<any>>;
  
  // Webhook Handling
  handleWebhook(eventType: string, payload: any): Promise<ApiResponse<void>>;
  validateWebhookSignature(payload: string, signature: string): Promise<boolean>;
}

export interface ISubscriptionNotificationService {
  // Notification Templates
  sendSubscriptionWelcome(subscription: ProviderSubscription): Promise<ApiResponse<void>>;
  sendPaymentSuccessful(transaction: PaymentTransaction): Promise<ApiResponse<void>>;
  sendPaymentFailed(transaction: PaymentTransaction): Promise<ApiResponse<void>>;
  sendInvoiceGenerated(invoice: SubscriptionInvoice): Promise<ApiResponse<void>>;
  sendSubscriptionExpiring(subscription: ProviderSubscription, daysUntilExpiry: number): Promise<ApiResponse<void>>;
  sendSubscriptionExpired(subscription: ProviderSubscription): Promise<ApiResponse<void>>;
  sendSubscriptionCancelled(subscription: ProviderSubscription): Promise<ApiResponse<void>>;
  sendTrialExpiring(subscription: ProviderSubscription, daysUntilExpiry: number): Promise<ApiResponse<void>>;
  sendTrialExpired(subscription: ProviderSubscription): Promise<ApiResponse<void>>;
  
  // Batch Notifications
  sendPaymentReminders(): Promise<ApiResponse<number>>;
  sendExpirationReminders(): Promise<ApiResponse<number>>;
  sendTrialReminders(): Promise<ApiResponse<number>>;
}

export interface ISubscriptionValidator {
  // Validation Rules
  validateSubscriptionCreation(request: CreateSubscriptionRequest): Promise<ApiResponse<boolean>>;
  validateSubscriptionUpdate(subscriptionId: string, updates: UpdateSubscriptionRequest): Promise<ApiResponse<boolean>>;
  validatePaymentAmount(amount: number, currency: string): Promise<ApiResponse<boolean>>;
  validateBillingCycle(cycle: string): Promise<ApiResponse<boolean>>;
  validatePaymentMethod(paymentMethodId: string, providerId: string): Promise<ApiResponse<boolean>>;
  
  // Business Rules
  canProviderSubscribe(providerId: string, planId: string): Promise<ApiResponse<boolean>>;
  canSubscriptionBeUpgraded(subscriptionId: string, newPlanId: string): Promise<ApiResponse<boolean>>;
  canSubscriptionBeDowngraded(subscriptionId: string, newPlanId: string): Promise<ApiResponse<boolean>>;
  canSubscriptionBeCancelled(subscriptionId: string): Promise<ApiResponse<boolean>>;
  
  // Feature Limits
  validateFeatureUsage(providerId: string, feature: string, requestedUsage: number): Promise<ApiResponse<boolean>>;
  calculateFeatureOverage(providerId: string, feature: string, currentUsage: number): Promise<ApiResponse<number>>;
}

// Factory interface for creating subscription services
export interface ISubscriptionServiceFactory {
  createSubscriptionService(): ISubscriptionService;
  createPaymentMethodService(): IPaymentMethodService;
  createFlutterwaveService(): IFlutterwaveService;
  createNotificationService(): ISubscriptionNotificationService;
  createValidatorService(): ISubscriptionValidator;
}

// Configuration interfaces
export interface SubscriptionConfig {
  flutterwave: {
    public_key: string;
    secret_key: string;
    webhook_secret: string;
    base_url: string;
  };
  features: {
    trial_days: number;
    grace_period_days: number;
    max_retry_attempts: number;
    webhook_timeout: number;
  };
  notifications: {
    expiry_reminder_days: number[];
    trial_reminder_days: number[];
    failed_payment_retry_days: number[];
  };
  limits: {
    max_payment_methods_per_provider: number;
    max_transactions_per_page: number;
    max_invoices_per_page: number;
  };
}
