import { IImageUploadAdapter } from '@/src/adapters/interfaces/IImageUploadAdapter';
import { INotificationAdapter } from '@/src/adapters/interfaces/INotificationAdapter';
import { IPlatformAdapter } from '@/src/adapters/interfaces/IPlatformAdapter';

// Web adapters
import { WebImageUploadAdapter } from '@/src/adapters/web/WebImageUploadAdapter';
import { WebNotificationAdapter } from '@/src/adapters/web/WebNotificationAdapter';
import { WebPlatformAdapter } from '@/src/adapters/web/WebPlatformAdapter';

// React Native adapters would be imported here when available
// import { ReactNativeImageUploadAdapter } from '@/src/adapters/reactnative/ReactNativeImageUploadAdapter';
// import { ReactNativeNotificationAdapter } from '@/src/adapters/reactnative/ReactNativeNotificationAdapter';

export type PlatformType = 'web' | 'reactnative' | 'server';

export interface AdapterConfig {
  platform?: PlatformType;
  forceAdapter?: {
    image?: IImageUploadAdapter;
    notification?: INotificationAdapter;
    platform?: IPlatformAdapter;
  };
}

/**
 * Factory for creating platform-appropriate adapters
 * Automatically detects the platform and provides the correct adapters
 */
export class AdapterFactory {
  private static instance: AdapterFactory;
  private platformAdapter: IPlatformAdapter | null = null;
  
  private constructor() {}

  static getInstance(): AdapterFactory {
    if (!AdapterFactory.instance) {
      AdapterFactory.instance = new AdapterFactory();
    }
    return AdapterFactory.instance;
  }

  /**
   * Detect the current platform
   */
  detectPlatform(): PlatformType {
    // Check if we're in a browser environment
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      return 'web';
    }

    // Check if we're in React Native environment
    if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
      return 'reactnative';
    }

    // Check for Node.js/server environment
    if (typeof global !== 'undefined' && typeof process !== 'undefined') {
      return 'server';
    }

    // Default fallback
    console.warn('Could not detect platform, defaulting to web');
    return 'web';
  }

  /**
   * Get platform adapter
   */
  getPlatformAdapter(config?: AdapterConfig): IPlatformAdapter {
    if (config?.forceAdapter?.platform) {
      this.platformAdapter = config.forceAdapter.platform;
      return this.platformAdapter;
    }

    if (this.platformAdapter) {
      return this.platformAdapter;
    }

    const platform = config?.platform || this.detectPlatform();

    switch (platform) {
      case 'web':
        this.platformAdapter = new WebPlatformAdapter();
        break;
      case 'reactnative':
        // this.platformAdapter = new ReactNativePlatformAdapter();
        console.warn('React Native platform adapter not yet implemented, falling back to web');
        this.platformAdapter = new WebPlatformAdapter();
        break;
      case 'server':
        // this.platformAdapter = new ServerPlatformAdapter();
        console.warn('Server platform adapter not yet implemented, falling back to web');
        this.platformAdapter = new WebPlatformAdapter();
        break;
      default:
        console.warn(`Unknown platform: ${platform}, falling back to web`);
        this.platformAdapter = new WebPlatformAdapter();
    }

    return this.platformAdapter;
  }

  /**
   * Get image upload adapter for current platform
   */
  getImageUploadAdapter(config?: AdapterConfig): IImageUploadAdapter {
    if (config?.forceAdapter?.image) {
      return config.forceAdapter.image;
    }

    const platform = config?.platform || this.detectPlatform();

    switch (platform) {
      case 'web':
        return new WebImageUploadAdapter();
      case 'reactnative':
        // return new ReactNativeImageUploadAdapter();
        console.warn('React Native image adapter not yet implemented, falling back to web');
        return new WebImageUploadAdapter();
      case 'server':
        // return new ServerImageUploadAdapter();
        console.warn('Server image adapter not yet implemented, falling back to web');
        return new WebImageUploadAdapter();
      default:
        console.warn(`Unknown platform: ${platform}, falling back to web adapter`);
        return new WebImageUploadAdapter();
    }
  }

  /**
   * Get notification adapter for current platform
   */
  getNotificationAdapter(config?: AdapterConfig): INotificationAdapter {
    if (config?.forceAdapter?.notification) {
      return config.forceAdapter.notification;
    }

    const platform = config?.platform || this.detectPlatform();

    switch (platform) {
      case 'web':
        return new WebNotificationAdapter();
      case 'reactnative':
        // return new ReactNativeNotificationAdapter();
        console.warn('React Native notification adapter not yet implemented, falling back to web');
        return new WebNotificationAdapter();
      case 'server':
        // return new ServerNotificationAdapter();
        console.warn('Server notification adapter not yet implemented, falling back to web');
        return new WebNotificationAdapter();
      default:
        console.warn(`Unknown platform: ${platform}, falling back to web adapter`);
        return new WebNotificationAdapter();
    }
  }

  /**
   * Get all adapters for current platform
   */
  getAllAdapters(config?: AdapterConfig): {
    platform: IPlatformAdapter;
    imageUpload: IImageUploadAdapter;
    notification: INotificationAdapter;
  } {
    return {
      platform: this.getPlatformAdapter(config),
      imageUpload: this.getImageUploadAdapter(config),
      notification: this.getNotificationAdapter(config)
    };
  }

  /**
   * Check which adapters are supported on current platform
   */
  getSupportedFeatures(config?: AdapterConfig): {
    imageUpload: boolean;
    notifications: boolean;
    platformDetection: boolean;
  } {
    const adapters = this.getAllAdapters(config);

    return {
      imageUpload: adapters.imageUpload.isSupported(),
      notifications: adapters.notification.isSupported(),
      platformDetection: true // Platform adapter should always work
    };
  }

  /**
   * Create a configuration summary for debugging
   */
  getConfigSummary(config?: AdapterConfig): {
    detectedPlatform: PlatformType;
    configuredPlatform?: PlatformType;
    forcedAdapters: {
      image: boolean;
      notification: boolean;
      platform: boolean;
    };
    supportedFeatures: ReturnType<AdapterFactory['getSupportedFeatures']>;
  } {
    return {
      detectedPlatform: this.detectPlatform(),
      configuredPlatform: config?.platform,
      forcedAdapters: {
        image: !!config?.forceAdapter?.image,
        notification: !!config?.forceAdapter?.notification,
        platform: !!config?.forceAdapter?.platform
      },
      supportedFeatures: this.getSupportedFeatures(config)
    };
  }

  /**
   * Reset cached adapters (useful for testing or platform switches)
   */
  reset(): void {
    this.platformAdapter = null;
  }
}
