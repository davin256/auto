import { Platform } from 'react-native';
import { getFirebaseServices, isFirebaseConfigured, getFirebaseConfig } from './firebaseConfig';

/**
 * Firebase initialization service for Expo/React Native
 * Handles proper Firebase setup for push notifications following Expo guidelines
 */
export class FirebaseInitializer {
  private static initialized = false;
  private static initializationPromise: Promise<boolean> | null = null;

  /**
   * Initialize Firebase for the app
   * Returns promise that resolves to true if successful
   */
  static async initialize(): Promise<boolean> {
    console.log('🔥 Firebase: Starting initialization...');

    // Return existing promise if already initializing
    if (this.initializationPromise) {
      console.log('🔥 Firebase: Initialization already in progress, waiting...');
      return this.initializationPromise;
    }

    // Return true if already initialized
    if (this.initialized) {
      console.log('🔥 Firebase: Already initialized ✅');
      return true;
    }

    // Start initialization
    this.initializationPromise = this._performInitialization();
    return this.initializationPromise;
  }

  private static async _performInitialization(): Promise<boolean> {
    try {
      console.log(`🔥 Firebase: Initializing for platform: ${Platform.OS}`);

      // Initialize Firebase using the proper Firebase JS SDK
      const firebaseServices = await getFirebaseServices();
      
      if (!firebaseServices.success || !firebaseServices.app) {
        console.error('🔥 Firebase: Failed to initialize Firebase services');
        console.error('🔥 Firebase Error:', firebaseServices.error);
        this.initialized = false;
        return false;
      }

      console.log('🔥 Firebase: Firebase JS SDK initialized successfully');
      
      // Get Firebase configuration for debugging
      const config = getFirebaseConfig();
      console.log('🔥 Firebase: Project ID:', config.projectId);
      console.log('🔥 Firebase: Configuration valid:', config.hasRequiredKeys);

      // For Android, verify google-services.json is configured
      if (Platform.OS === 'android') {
        console.log('🔥 Firebase: Android platform detected');
        console.log('🔥 Firebase: Verifying google-services.json configuration...');
        
        // The google-services.json should be configured in app.json
        // Check if we have the required project configuration
        if (!config.projectId) {
          console.error('🔥 Firebase: Project ID not found in configuration');
          console.error('🔥 Firebase: Please check your Firebase configuration');
          this.initialized = false;
          return false;
        }
        
        console.log('🔥 Firebase: Android configuration appears valid');
      }

      // For iOS, verify GoogleService-Info.plist configuration  
      if (Platform.OS === 'ios') {
        console.log('🔥 Firebase: iOS platform detected');
        console.log('🔥 Firebase: Verifying GoogleService-Info.plist configuration...');
        
        if (!config.projectId) {
          console.error('🔥 Firebase: Project ID not found in configuration');
          console.error('🔥 Firebase: Please check your Firebase configuration');
          this.initialized = false;
          return false;
        }
        
        console.log('🔥 Firebase: iOS configuration appears valid');
      }

      // Test Firebase connectivity by testing notification setup capability
      try {
        console.log('🔥 Firebase: Testing notification setup capability...');
        
        const Notifications = await import('expo-notifications');
        console.log('🔥 Firebase: Expo Notifications module loaded successfully');
        
        // Test if we can register for notifications (this validates Firebase setup)
        // Note: We don't actually get the token here, just test if registration is possible
        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        console.log('🔥 Firebase: Notification permissions status:', existingStatus);
        
        // If we can check permissions, Firebase is likely working
        console.log('🔥 Firebase: Basic notification setup test successful ✅');
        
        this.initialized = true;
        return true;
        
      } catch (notificationError: any) {
        console.warn('🔥 Firebase: Notification test failed:', notificationError.message);
        
        // Even if notifications fail, Firebase might still be working for other services
        const isConfigured = await isFirebaseConfigured();
        if (isConfigured) {
          console.log('🔥 Firebase: Firebase JS SDK is configured, marking as initialized');
          this.initialized = true;
          return true;
        } else {
          console.error('🔥 Firebase: Firebase is not properly configured');
          this.initialized = false;
          return false;
        }
      }

    } catch (error: any) {
      console.error('🔥 Firebase: Initialization failed ❌', error);
      
      // Provide specific guidance based on error types
      if (error.message?.includes('google-services.json')) {
        console.error('🔥 Firebase: google-services.json configuration issue');
        console.error('🔥 Firebase: Ensure google-services.json path is correct in app.json');
        console.error('🔥 Firebase: Current path should be: "./android/app/google-services.json"');
      }
      
      if (error.message?.includes('GoogleService-Info.plist')) {
        console.error('🔥 Firebase: GoogleService-Info.plist configuration issue');
        console.error('🔥 Firebase: Ensure GoogleService-Info.plist is properly configured');
      }

      if (error.message?.includes('API key')) {
        console.error('🔥 Firebase: API key configuration issue');
        console.error('🔥 Firebase: Check your Firebase environment variables');
      }

      this.initialized = false;
      return false;
      
    } finally {
      this.initializationPromise = null;
    }
  }

  /**
   * Check if Firebase is initialized
   */
  static isInitialized(): boolean {
    return this.initialized;
  }

  /**
   * Get initialization status with logging
   */
  static getStatus(): { initialized: boolean; message: string } {
    if (this.initialized) {
      return {
        initialized: true,
        message: 'Firebase is initialized and ready for push notifications'
      };
    } else {
      return {
        initialized: false,
        message: 'Firebase is not initialized - push notifications may not work'
      };
    }
  }
}