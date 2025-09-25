// Import real services
import { AuthService } from './authService';
import * as bookingService from './bookingService';
import { UserService } from './userService';
import { enhancedBookingService } from './enhancedBookingService';
import { ratingService } from './ratingService';
import { clientVehicleService } from './clientVehicleService';
import { providerServiceService } from './providerServiceService';
import { serviceItemService } from './serviceItemService';
import { notificationService } from './notificationService';
import { messagingService } from './messagingService';

// Keep this simple - we only use real services now
export enum ServiceProvider {
  SUPABASE = 'supabase',
}

export class ServiceFactory {
  private static instance: ServiceFactory;

  private constructor() {}

  public static getInstance(): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory();
    }
    return ServiceFactory.instance;
  }

  // Direct getters for real services
  public getAuthService() {
    return AuthService;
  }

  // Static convenience for payment service
  public static getPaymentService() {
    return ServiceFactory.getInstance().getPaymentService();
  }

  public getBookingService() {
    return bookingService;
  }

  public getUserService() {
    // Provide a singleton instance for class-based service
    if (!(this as any)._userSvc) {
      (this as any)._userSvc = new UserService();
    }
    return (this as any)._userSvc as UserService;
  }

  public getEnhancedBookingService() {
    return enhancedBookingService;
  }

  public getRatingService() {
    return ratingService;
  }

  public getClientVehicleService() {
    return clientVehicleService;
  }

  public getProviderServiceService() {
    return providerServiceService;
  }

  public getServiceItemService() {
    return serviceItemService;
  }

  public getNotificationService() {
    return notificationService;
  }

  public getMessagingService() {
    return messagingService;
  }

  // Minimal payment service adapter for app screens
  public getPaymentService() {
    return {
      // Accepts a generic shape used by UI and records/logs intent.
      async processPayment(input: {
        userId: string;
        amount: number;
        currency: string;
        type?: string;
        description?: string;
        metadata?: Record<string, any>;
      }): Promise<{ success: boolean; error?: string }> {
        try {
          console.log('[ServiceFactory] processPayment adapter called', input);
          // TODO: Integrate with subscriptions/transactions once backend flow is finalized.
          return { success: true };
        } catch (e) {
          const msg = e instanceof Error ? e.message : String(e);
          return { success: false, error: msg };
        }
      },
    };
  }

  // Utility method to get all services at once
  public getAllServices() {
    return {
      auth: this.getAuthService(),
      booking: this.getBookingService(),
      user: this.getUserService(),
      enhancedBooking: this.getEnhancedBookingService(),
      rating: this.getRatingService(),
      clientVehicle: this.getClientVehicleService(),
      providerService: this.getProviderServiceService(),
      serviceItem: this.getServiceItemService(),
      notification: this.getNotificationService(),
      messaging: this.getMessagingService(),
    };
  }
}

// Convenience function for easy access
export const getServices = () => {
  return ServiceFactory.getInstance().getAllServices();
};

// Individual service getters for backward compatibility
export const getAuthService = () => {
  return ServiceFactory.getInstance().getAuthService();
};

export const getBookingService = () => {
  return ServiceFactory.getInstance().getBookingService();
};

export const getUserService = () => {
  return ServiceFactory.getInstance().getUserService();
};

export const getNotificationService = () => {
  return ServiceFactory.getInstance().getNotificationService();
};

export const getMessagingService = () => {
  return ServiceFactory.getInstance().getMessagingService();
};
