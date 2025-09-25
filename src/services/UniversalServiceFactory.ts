import { AdapterFactory, AdapterConfig, PlatformType } from './AdapterFactory';

// Core business logic services (UI-agnostic)
import { UserService } from './userService';
import { ProviderService } from './ProviderService';
import { ReviewService } from './ReviewService';
import { AuthService } from './authService';

// Enhanced platform-aware services
import { EnhancedImageUploadService } from './EnhancedImageUploadService';
import { EnhancedNotificationService } from './EnhancedNotificationService';

// Interfaces
import { IUserService } from '@/src/interfaces/IUserService';
import { IProviderService } from '@/src/interfaces/IProviderService';
import { IReviewService } from '@/src/interfaces/IReviewService';

export interface ServiceFactoryConfig extends AdapterConfig {
  // Service-specific configuration
  storage?: {
    defaultBucket?: string;
    maxFileSize?: number;
  };
  notifications?: {
    serviceWorkerPath?: string;
    vapidPublicKey?: string;
  };
}

/**
 * Universal Service Factory that provides platform-agnostic services
 * Automatically detects the platform and configures services with appropriate adapters
 */
export class UniversalServiceFactory {
  private static instance: UniversalServiceFactory;
  private adapterFactory: AdapterFactory;
  private config: ServiceFactoryConfig;
  
  // Service instances (singletons)
  private userService?: IUserService;
  private providerService?: IProviderService;
  private reviewService?: IReviewService;
  private imageUploadService?: EnhancedImageUploadService;
  private notificationService?: EnhancedNotificationService;

  private constructor(config: ServiceFactoryConfig = {}) {
    this.config = config;
    this.adapterFactory = AdapterFactory.getInstance();
  }

  static getInstance(config?: ServiceFactoryConfig): UniversalServiceFactory {
    if (!UniversalServiceFactory.instance) {
      UniversalServiceFactory.instance = new UniversalServiceFactory(config);
    }
    
    // Update configuration if provided
    if (config) {
      UniversalServiceFactory.instance.updateConfig(config);
    }
    
    return UniversalServiceFactory.instance;
  }

  /**
   * Update factory configuration
   */
  updateConfig(config: ServiceFactoryConfig): void {
    this.config = { ...this.config, ...config };
    this.clearServiceInstances(); // Force recreation with new config
  }

  /**
   * Get platform information
   */
  getPlatformInfo(): {
    detected: PlatformType;
    configured?: PlatformType;
    supportedFeatures: ReturnType<AdapterFactory['getSupportedFeatures']>;
    configSummary: ReturnType<AdapterFactory['getConfigSummary']>;
  } {
    return {
      detected: this.adapterFactory.detectPlatform(),
      configured: this.config.platform,
      supportedFeatures: this.adapterFactory.getSupportedFeatures(this.config),
      configSummary: this.adapterFactory.getConfigSummary(this.config)
    };
  }

  // Core business logic services (UI-agnostic)
  
  getUserService(): IUserService {
    if (!this.userService) {
      this.userService = new UserService();
    }
    return this.userService;
  }

  getProviderService(): IProviderService {
    if (!this.providerService) {
      this.providerService = new ProviderService();
    }
    return this.providerService;
  }

  getReviewService(): IReviewService {
    if (!this.reviewService) {
      this.reviewService = new ReviewService();
    }
    return this.reviewService;
  }

  getAuthService(): typeof AuthService {
    return AuthService; // Static methods, no instantiation needed
  }

  // Platform-aware services (use adapters)
  
  getImageUploadService(): EnhancedImageUploadService {
    if (!this.imageUploadService) {
      const adapter = this.adapterFactory.getImageUploadAdapter(this.config);
      this.imageUploadService = new EnhancedImageUploadService(adapter);
    }
    return this.imageUploadService;
  }

  getNotificationService(): EnhancedNotificationService {
    if (!this.notificationService) {
      const adapter = this.adapterFactory.getNotificationAdapter(this.config);
      this.notificationService = new EnhancedNotificationService(adapter);
    }
    return this.notificationService;
  }

  // Convenience methods with default configuration
  
  async getImageUploadServiceReady(defaultBucket?: string): Promise<EnhancedImageUploadService> {
    const service = this.getImageUploadService();
    
    // Set default bucket if provided and not already configured
    if (defaultBucket && !this.config.storage?.defaultBucket) {
      this.config.storage = { ...this.config.storage, defaultBucket };
    }
    
    return service;
  }

  async getNotificationServiceReady(userId?: string): Promise<EnhancedNotificationService> {
    const service = this.getNotificationService();
    
    // Initialize if not already done
    if (!service.isSupported()) {
      console.warn('Notifications not supported on current platform');
      return service;
    }

    try {
      const initResult = await service.initialize(userId, this.config.notifications);
      if (!initResult.success) {
        console.warn('Failed to initialize notification service:', initResult.error);
      }
    } catch (error) {
      console.error('Error initializing notification service:', error);
    }
    
    return service;
  }

  // Platform feature checks
  
  isImageUploadSupported(): boolean {
    return this.adapterFactory.getSupportedFeatures(this.config).imageUpload;
  }

  areNotificationsSupported(): boolean {
    return this.adapterFactory.getSupportedFeatures(this.config).notifications;
  }

  // Service availability checks with graceful degradation
  
  async getAvailableServices(): Promise<{
    core: {
      user: boolean;
      provider: boolean;
      review: boolean;
      auth: boolean;
    };
    enhanced: {
      imageUpload: boolean;
      notifications: boolean;
    };
    platformInfo: ReturnType<UniversalServiceFactory['getPlatformInfo']>;
  }> {
    const platformInfo = this.getPlatformInfo();
    
    return {
      core: {
        user: true,
        provider: true,
        review: true,
        auth: true
      },
      enhanced: {
        imageUpload: this.isImageUploadSupported(),
        notifications: this.areNotificationsSupported()
      },
      platformInfo
    };
  }

  // Testing and debugging utilities
  
  async testServices(): Promise<{
    core: Record<string, { available: boolean; error?: string }>;
    enhanced: Record<string, { available: boolean; supported: boolean; error?: string }>;
  }> {
    const results = {
      core: {} as Record<string, { available: boolean; error?: string }>,
      enhanced: {} as Record<string, { available: boolean; supported: boolean; error?: string }>
    };

    // Test core services
    try {
      this.getUserService();
      results.core.user = { available: true };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      results.core.user = { available: false, error: message };
    }

    try {
      this.getProviderService();
      results.core.provider = { available: true };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      results.core.provider = { available: false, error: message };
    }

    try {
      this.getReviewService();
      results.core.review = { available: true };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      results.core.review = { available: false, error: message };
    }

    try {
      this.getAuthService();
      results.core.auth = { available: true };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      results.core.auth = { available: false, error: message };
    }

    // Test enhanced services
    try {
      const service = this.getImageUploadService();
      results.enhanced.imageUpload = { 
        available: true, 
        supported: service.isSupported() 
      };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      results.enhanced.imageUpload = { 
        available: false, 
        supported: false, 
        error: message 
      };
    }

    try {
      const service = this.getNotificationService();
      results.enhanced.notifications = { 
        available: true, 
        supported: service.isSupported() 
      };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      results.enhanced.notifications = { 
        available: false, 
        supported: false, 
        error: message 
      };
    }

    return results;
  }

  // Factory management
  
  private clearServiceInstances(): void {
    this.userService = undefined;
    this.providerService = undefined;
    this.reviewService = undefined;
    this.imageUploadService = undefined;
    this.notificationService = undefined;
  }

  reset(): void {
    this.clearServiceInstances();
    this.adapterFactory.reset();
  }

  // Static convenience method for quick setup
  static async createForPlatform(
    platform?: PlatformType,
    config?: Omit<ServiceFactoryConfig, 'platform'>
  ): Promise<UniversalServiceFactory> {
    const fullConfig: ServiceFactoryConfig = {
      ...config,
      platform
    };

    const factory = UniversalServiceFactory.getInstance(fullConfig);
    
    // Test services to ensure they work
    const testResults = await factory.testServices();
    
    // Log any issues
    Object.entries(testResults.core).forEach(([service, result]) => {
      if (!result.available) {
        console.error(`Core service ${service} failed to initialize:`, result.error);
      }
    });

    Object.entries(testResults.enhanced).forEach(([service, result]) => {
      if (!result.available) {
        console.error(`Enhanced service ${service} failed to initialize:`, result.error);
      } else if (!result.supported) {
        console.warn(`Enhanced service ${service} not supported on current platform`);
      }
    });

    return factory;
  }
}
