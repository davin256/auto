export type PlatformType = 'web' | 'ios' | 'android' | 'desktop' | 'server';

export interface PlatformInfo {
  type: PlatformType;
  version?: string;
  isDebug: boolean;
  supportsFileSystem: boolean;
  supportsPushNotifications: boolean;
  supportsCamera: boolean;
  supportsGPS: boolean;
}

export interface IPlatformAdapter {
  /**
   * Get current platform information
   */
  getPlatformInfo(): PlatformInfo;

  /**
   * Check if running on web
   */
  isWeb(): boolean;

  /**
   * Check if running on mobile (iOS/Android)
   */
  isMobile(): boolean;

  /**
   * Check if running on desktop
   */
  isDesktop(): boolean;

  /**
   * Check if running on server
   */
  isServer(): boolean;

  /**
   * Get device/browser user agent
   */
  getUserAgent(): string;

  /**
   * Check if feature is supported on current platform
   */
  isFeatureSupported(feature: 'push' | 'camera' | 'gps' | 'filesystem' | 'background'): boolean;

  /**
   * Get platform-specific configuration
   */
  getPlatformConfig(): Record<string, any>;

  /**
   * Open URL in platform-appropriate way
   */
  openURL(url: string): Promise<boolean>;

  /**
   * Share content using platform sharing
   */
  shareContent(content: { title?: string; message: string; url?: string }): Promise<boolean>;

  /**
   * Get application version
   */
  getAppVersion(): string;
}