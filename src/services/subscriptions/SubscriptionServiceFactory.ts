import { ISubscriptionServiceFactory } from '@/src/interfaces/ISubscriptionService';
import { SubscriptionService } from './SubscriptionService';
import { FlutterwaveService } from './FlutterwaveService';
import { SubscriptionNotificationService } from './SubscriptionNotificationService';
import { SubscriptionValidator } from './SubscriptionValidator';
import { PaymentMethodService } from './PaymentMethodService';

export class SubscriptionServiceFactory implements ISubscriptionServiceFactory {
  private static instance: SubscriptionServiceFactory;

  private constructor() {}

  public static getInstance(): SubscriptionServiceFactory {
    if (!SubscriptionServiceFactory.instance) {
      SubscriptionServiceFactory.instance = new SubscriptionServiceFactory();
    }
    return SubscriptionServiceFactory.instance;
  }

  createSubscriptionService(): SubscriptionService {
    return new SubscriptionService();
  }

  createPaymentMethodService(): PaymentMethodService {
    return new PaymentMethodService();
  }

  createFlutterwaveService(): FlutterwaveService {
    return new FlutterwaveService();
  }

  createNotificationService(): SubscriptionNotificationService {
    return new SubscriptionNotificationService();
  }

  createValidatorService(): SubscriptionValidator {
    return new SubscriptionValidator();
  }
}
