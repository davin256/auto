import { IPlatformAdapter, PlatformType, PlatformInfo } from '../interfaces/IPlatformAdapter';

export class WebPlatformAdapter implements IPlatformAdapter {
  getPlatformInfo(): PlatformInfo {
    return {
      type: 'web',
      version: this.getBrowserVersion(),
      isDebug: process.env.NODE_ENV === 'development',
      supportsFileSystem: 'File' in window,
      supportsPushNotifications: 'Notification' in window && 'serviceWorker' in navigator,
      supportsCamera: 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices,
      supportsGPS: 'geolocation' in navigator
    };
  }

  isWeb(): boolean {
    return true;
  }

  isMobile(): boolean {
    return false;
  }

  isDesktop(): boolean {
    return !this.isMobileDevice();
  }

  isServer(): boolean {
    return false;
  }

  getUserAgent(): string {
    return navigator.userAgent;
  }

  isFeatureSupported(feature: 'push' | 'camera' | 'gps' | 'filesystem' | 'background'): boolean {
    switch (feature) {
      case 'push':
        return 'Notification' in window && 'serviceWorker' in navigator;
      case 'camera':
        return 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices;
      case 'gps':
        return 'geolocation' in navigator;
      case 'filesystem':
        return 'File' in window && 'FileReader' in window;
      case 'background':
        return 'serviceWorker' in navigator;
      default:
        return false;
    }
  }

  getPlatformConfig(): Record<string, any> {
    return {
      browser: this.getBrowserName(),
      version: this.getBrowserVersion(),
      isMobile: this.isMobileDevice(),
      isTouch: 'ontouchstart' in window,
      screenSize: {
        width: window.screen.width,
        height: window.screen.height
      },
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      },
      colorScheme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    };
  }

  async openURL(url: string): Promise<boolean> {
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
      return true;
    } catch (error) {
      console.error('Failed to open URL:', error);
      return false;
    }
  }

  async shareContent(content: { title?: string; message: string; url?: string }): Promise<boolean> {
    // Use Web Share API if available
    if ('share' in navigator) {
      try {
        await navigator.share({
          title: content.title,
          text: content.message,
          url: content.url
        });
        return true;
      } catch (error) {
        // User cancelled or error occurred
        console.log('Share cancelled or failed:', error);
      }
    }

    // Fallback: copy to clipboard
    try {
      const textToShare = [
        content.title,
        content.message,
        content.url
      ].filter(Boolean).join('\n');

      await navigator.clipboard.writeText(textToShare);
      
      // Show a simple notification
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Copied to clipboard', {
          body: 'Content has been copied to your clipboard'
        });
      }
      
      return true;
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      return false;
    }
  }

  getAppVersion(): string {
    return process.env.EXPO_PUBLIC_APP_VERSION || 
           process.env.REACT_APP_VERSION || 
           '1.0.0';
  }

  // Private helper methods
  private getBrowserName(): string {
    const userAgent = navigator.userAgent;
    
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('SamsungBrowser')) return 'Samsung Browser';
    if (userAgent.includes('Opera') || userAgent.includes('OPR')) return 'Opera';
    if (userAgent.includes('Trident')) return 'Internet Explorer';
    if (userAgent.includes('Edge')) return 'Microsoft Edge';
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Safari')) return 'Safari';
    
    return 'Unknown';
  }

  private getBrowserVersion(): string {
    const userAgent = navigator.userAgent;
    const browser = this.getBrowserName();
    
    let versionMatch;
    switch (browser) {
      case 'Firefox':
        versionMatch = userAgent.match(/Firefox\/(\d+\.?\d*)/);
        break;
      case 'Chrome':
        versionMatch = userAgent.match(/Chrome\/(\d+\.?\d*)/);
        break;
      case 'Safari':
        versionMatch = userAgent.match(/Version\/(\d+\.?\d*)/);
        break;
      case 'Microsoft Edge':
        versionMatch = userAgent.match(/Edge\/(\d+\.?\d*)/);
        break;
      default:
        return 'Unknown';
    }
    
    return versionMatch ? versionMatch[1] : 'Unknown';
  }

  private isMobileDevice(): boolean {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
           (navigator.maxTouchPoints > 0 && window.innerWidth < 768);
  }
}