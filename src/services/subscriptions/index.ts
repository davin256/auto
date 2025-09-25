// Subscription Services Export
import { SubscriptionServiceFactory } from './SubscriptionServiceFactory';
export { SubscriptionService } from './SubscriptionService';
export { FlutterwaveService } from './FlutterwaveService';
export { SubscriptionNotificationService } from './SubscriptionNotificationService';
export { SubscriptionValidator } from './SubscriptionValidator';
export { SubscriptionWorkflowHandler } from './SubscriptionWorkflowHandler';
export { PaymentMethodService } from './PaymentMethodService';
export { SubscriptionServiceFactory } from './SubscriptionServiceFactory';

// Re-export interfaces for convenience
export type {
  ISubscriptionService,
  IPaymentMethodService,
  IFlutterwaveService,
  ISubscriptionNotificationService,
  ISubscriptionValidator,
  ISubscriptionServiceFactory,
  SubscriptionConfig
} from '@/src/interfaces/ISubscriptionService';

// Re-export types for convenience
export type {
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
  TransactionStatus,
  BillingCycle,
  PaymentMethodType,
  InvoiceStatus,
  FlutterwaveWebhookEvent,
  FlutterwaveWebhookPayload
} from '@/src/types/subscription';

// Factory instance for easy access
export const subscriptionServiceFactory = SubscriptionServiceFactory.getInstance();
