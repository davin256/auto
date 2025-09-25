import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { supabase } from './supabase';
import { FirebaseInitializer } from './firebase';

interface PushTokenData {
  id?: number;
  user_id: string;
  token: string;
  platform: 'ios' | 'android' | 'web';
  device_id?: string;
  active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export class PushTokenService {
  private static instance: PushTokenService;

  static getInstance(): PushTokenService {
    if (!PushTokenService.instance) {
      PushTokenService.instance = new PushTokenService();
    }
    return PushTokenService.instance;
  }

  /**
   * Attach push token to user during login
   */
  async attachTokenToUser(userId: string): Promise<boolean> {
    try {
      console.log('🔔 PushTokenService: Attaching token for user:', userId.substring(0, 8) + '...');

      // Get push token
      const token = await this.getExponentPushToken();
      if (!token) {
        console.warn('🔔 PushTokenService: No push token available');
        return false;
      }

      // Save/update token in database
      await this.savePushToken(userId, token);

      console.log('🔔 PushTokenService: Successfully attached push token ✅');
      return true;
    } catch (error) {
      console.error('🔔 PushTokenService: Failed to attach push token:', error);
      return false;
    }
  }

  /**
   * Cleanup push tokens during logout
   */
  async cleanupTokensForUser(userId: string): Promise<boolean> {
    try {
      console.log('🔔 PushTokenService: Cleaning up tokens for user:', userId.substring(0, 8) + '...');

      // Get current device token to keep it inactive rather than delete
      const currentToken = await this.getExponentPushToken();

      if (currentToken) {
        // Mark current device token as inactive instead of deleting
        await this.deactivatePushToken(userId, currentToken);
      } else {
        // If we can't get the current token, deactivate all tokens for this user
        await this.deactivateAllUserTokens(userId);
      }

      console.log('🔔 PushTokenService: Successfully cleaned up push tokens ✅');
      return true;
    } catch (error) {
      console.error('🔔 PushTokenService: Failed to cleanup push tokens:', error);
      return false;
    }
  }

  /**
   * Re-activate tokens during login (if they exist)
   */
  async reactivateTokensForUser(userId: string): Promise<boolean> {
    try {
      console.log('🔔 PushTokenService: Reactivating tokens for user:', userId.substring(0, 8) + '...');

      const currentToken = await this.getExponentPushToken();
      if (!currentToken) {
        console.warn('🔔 PushTokenService: No current push token available for reactivation');
        return false;
      }

      // Check if token exists and reactivate it
      const { data: existingToken, error } = await supabase
        .from('push_tokens')
        .select('*')
        .eq('user_id', userId)
        .eq('token', currentToken)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (existingToken) {
        // Reactivate existing token
        const { error: updateError } = await supabase
          .from('push_tokens')
          .update({
            active: true,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingToken.id);

        if (updateError) throw updateError;

        console.log('🔔 PushTokenService: Reactivated existing token ✅');
      } else {
        // Create new token entry
        await this.savePushToken(userId, currentToken);
        console.log('🔔 PushTokenService: Created new token entry ✅');
      }

      return true;
    } catch (error) {
      console.error('🔔 PushTokenService: Failed to reactivate tokens:', error);
      return false;
    }
  }

  /**
   * Get Expo push token
   */
  private async getExponentPushToken(): Promise<string | null> {
    try {
      if (!Device.isDevice) {
        console.warn('🔔 PushTokenService: Must use physical device for push notifications');
        return null;
      }

      // Check permissions
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.warn('🔔 PushTokenService: Push notification permission denied');
        return null;
      }

      // Ensure Firebase is initialized
      if (!FirebaseInitializer.isInitialized()) {
        console.warn('🔔 PushTokenService: Firebase not initialized, attempting to initialize...');
        const firebaseReady = await FirebaseInitializer.initialize();
        if (!firebaseReady) {
          console.warn('🔔 PushTokenService: Firebase initialization failed');
          return null;
        }
      }

      // Get the token
      const tokenData = await Notifications.getExpoPushTokenAsync({
        projectId: process.env.EXPO_PUBLIC_PROJECT_ID,
      });

      return tokenData.data;
    } catch (error: any) {
      if (error.message?.includes('FirebaseApp is not initialized')) {
        console.warn('🔔 PushTokenService: Firebase not initialized for push notifications');
        return null;
      }
      console.error('🔔 PushTokenService: Error getting push token:', error);
      return null;
    }
  }

  /**
   * Save push token to database
   */
  private async savePushToken(userId: string, token: string): Promise<void> {
    const tokenData: Omit<PushTokenData, 'id' | 'created_at' | 'updated_at'> = {
      user_id: userId,
      token,
      platform: Platform.OS as 'ios' | 'android',
      device_id: Device.deviceName || 'unknown',
      active: true,
    };

    const { error } = await supabase
      .from('push_tokens')
      .upsert([{
        ...tokenData,
        updated_at: new Date().toISOString()
      }], {
        onConflict: 'user_id,token',
        ignoreDuplicates: false
      });

    if (error) throw error;
  }

  /**
   * Deactivate specific push token
   */
  private async deactivatePushToken(userId: string, token: string): Promise<void> {
    const { error } = await supabase
      .from('push_tokens')
      .update({
        active: false,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)
      .eq('token', token);

    if (error) throw error;
  }

  /**
   * Deactivate all user tokens
   */
  private async deactivateAllUserTokens(userId: string): Promise<void> {
    const { error } = await supabase
      .from('push_tokens')
      .update({
        active: false,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId);

    if (error) throw error;
  }

  /**
   * Get active tokens for user
   */
  async getActiveTokensForUser(userId: string): Promise<PushTokenData[]> {
    const { data, error } = await supabase
      .from('push_tokens')
      .select('*')
      .eq('user_id', userId)
      .eq('active', true);

    if (error) throw error;
    return data || [];
  }

  /**
   * Remove expired or invalid tokens
   */
  async cleanupInvalidTokens(userId: string): Promise<void> {
    try {
      // This would typically be called after receiving delivery failure reports
      // For now, we'll just clean up tokens older than 90 days that haven't been updated
      const ninetyDaysAgo = new Date();
      ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

      const { error } = await supabase
        .from('push_tokens')
        .delete()
        .eq('user_id', userId)
        .lt('updated_at', ninetyDaysAgo.toISOString());

      if (error) throw error;
    } catch (error) {
      console.error('🔔 PushTokenService: Failed to cleanup invalid tokens:', error);
    }
  }
}

// Export singleton instance
export const pushTokenService = PushTokenService.getInstance();