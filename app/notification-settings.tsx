import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import { useNotifications } from '@/src/hooks/useNotifications';
import { NotificationCategory, NotificationPreferences } from '@/src/types/notifications';
import { DEFAULT_NOTIFICATION_PREFERENCES } from '@/src/config/notifications';
import * as Notifications from 'expo-notifications';
import { Linking } from 'react-native';
import { HeaderWithBack } from '@/src/components/navigation/HeaderWithBack';

const colors = {
  primary: '#f5f5f5',
  secondary: '#ffffff',
  gray: '#666666',
  lightGray: '#b0b0b0',
  darkGray: '#333333',
  white: '#ffffff',
  black: '#000000',
  accent: '#007AFF',
  success: '#27AE60',
  warning: '#F39C12',
  danger: '#E74C3C',
};

export default function NotificationSettingsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { permissionStatus, updatePreferences } = useNotifications();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  type NotificationPreferencesUI = NotificationPreferences & {
    quietHours: NonNullable<NotificationPreferences['quietHours']>;
  };
  const [preferences, setPreferences] = useState<NotificationPreferencesUI>({
    ...DEFAULT_NOTIFICATION_PREFERENCES,
    userId: (user?.id as string) || '',
    quietHours: DEFAULT_NOTIFICATION_PREFERENCES.quietHours || {
      enabled: true,
      start: '22:00',
      end: '08:00',
    },
  });
  const [systemPermissionStatus, setSystemPermissionStatus] = useState<'granted' | 'denied' | 'undetermined'>('undetermined');

  useEffect(() => {
    loadNotificationSettings();
    checkSystemPermissions();
  }, []);

  const loadNotificationSettings = async () => {
    try {
      setLoading(true);
      // In a real app, you'd load user preferences from the database
      // For now, we'll use the defaults
      setPreferences(prev => ({
        ...prev,
        ...DEFAULT_NOTIFICATION_PREFERENCES,
        userId: (user?.id as string) || prev.userId || '',
        quietHours: DEFAULT_NOTIFICATION_PREFERENCES.quietHours || prev.quietHours,
      }));
    } catch (error) {
      console.error('Failed to load notification settings:', error);
      Alert.alert('Error', 'Failed to load notification settings');
    } finally {
      setLoading(false);
    }
  };

  const checkSystemPermissions = async () => {
    try {
      const { status } = await Notifications.getPermissionsAsync();
      setSystemPermissionStatus(status);
    } catch (error) {
      console.error('Failed to check system permissions:', error);
    }
  };

  const requestSystemPermissions = async () => {
    try {
      const { status } = await Notifications.requestPermissionsAsync({
        ios: {
          allowAlert: true,
          allowBadge: true,
          allowSound: true,
        },
      });
      
      setSystemPermissionStatus(status);
      
      if (status === 'granted') {
        Alert.alert('Permissions Granted', 'You can now receive push notifications!');
      } else if (status === 'denied') {
        Alert.alert(
          'Permissions Denied',
          'To receive notifications, please enable them in your device settings.',
          [
            { text: 'Cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]
        );
      }
    } catch (error) {
      console.error('Failed to request permissions:', error);
      Alert.alert('Error', 'Failed to request notification permissions');
    }
  };

  const updateCategoryPreference = async (category: NotificationCategory, enabled: boolean) => {
    try {
      const newPreferences = {
        ...preferences,
        categories: {
          ...preferences.categories,
          [category]: enabled,
        },
      };
      
      setPreferences(newPreferences);
      
      // Save to backend
      setSaving(true);
      const success = await updatePreferences(newPreferences);
      
      if (!success) {
        throw new Error('Failed to save preferences');
      }
    } catch (error) {
      console.error('Failed to update preference:', error);
      Alert.alert('Error', 'Failed to save notification preferences');
      // Revert the change
      setPreferences(prev => ({
        ...prev,
        categories: {
          ...prev.categories,
          [category]: !enabled,
        },
      }));
    } finally {
      setSaving(false);
    }
  };

  const updateGeneralPreference = async (key: keyof Omit<NotificationPreferences, 'categories' | 'quietHours'>, value: boolean) => {
    try {
      const newPreferences = {
        ...preferences,
        [key]: value,
      };
      
      setPreferences(newPreferences);
      
      // Save to backend
      setSaving(true);
      const success = await updatePreferences(newPreferences);
      
      if (!success) {
        throw new Error('Failed to save preferences');
      }
    } catch (error) {
      console.error('Failed to update preference:', error);
      Alert.alert('Error', 'Failed to save notification preferences');
      // Revert the change
      setPreferences(prev => ({
        ...prev,
        [key]: !value,
      }));
    } finally {
      setSaving(false);
    }
  };

  const toggleQuietHours = async () => {
    const newEnabled = !preferences.quietHours.enabled;
    try {
      const newPreferences = {
        ...preferences,
        quietHours: {
          ...preferences.quietHours,
          enabled: newEnabled,
        },
      };
      
      setPreferences(newPreferences);
      
      setSaving(true);
      const success = await updatePreferences(newPreferences);
      
      if (!success) {
        throw new Error('Failed to save preferences');
      }
    } catch (error) {
      console.error('Failed to update quiet hours:', error);
      Alert.alert('Error', 'Failed to save quiet hours setting');
      setPreferences(prev => ({
        ...prev,
        quietHours: {
          ...prev.quietHours,
          enabled: !newEnabled,
        },
      }));
    } finally {
      setSaving(false);
    }
  };

  const notificationCategories = [
    { key: 'booking_updates' as NotificationCategory, title: 'Booking Updates', description: 'Booking confirmations, reminders, and changes' },
    { key: 'payment_updates' as NotificationCategory, title: 'Payment Updates', description: 'Payment confirmations and billing notifications' },
    { key: 'provider_updates' as NotificationCategory, title: 'Provider Updates', description: 'Updates about your provider account and services' },
    { key: 'messages' as NotificationCategory, title: 'Messages', description: 'New messages and chat notifications' },
    { key: 'reviews' as NotificationCategory, title: 'Reviews & Ratings', description: 'Review requests and responses' },
    { key: 'promotions' as NotificationCategory, title: 'Promotions & Offers', description: 'Special deals and promotional content' },
    { key: 'reminders' as NotificationCategory, title: 'Reminders', description: 'Service reminders and important notifications' },
    { key: 'system_updates' as NotificationCategory, title: 'System Updates', description: 'App updates and system notifications' },
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading notification settings...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title="Notification Settings" 
        onBack={() => router.back()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        {/* System Permissions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Device Permissions</Text>
          <View style={styles.permissionCard}>
            <View style={styles.permissionInfo}>
              <Text style={styles.permissionTitle}>Push Notifications</Text>
              <Text style={styles.permissionDescription}>
                {systemPermissionStatus === 'granted' 
                  ? 'Notifications are enabled on your device'
                  : systemPermissionStatus === 'denied'
                  ? 'Notifications are disabled on your device'
                  : 'Notification permissions not determined'
                }
              </Text>
            </View>
            
            {systemPermissionStatus !== 'granted' && (
              <TouchableOpacity 
                style={styles.enableButton}
                onPress={requestSystemPermissions}
              >
                <Text style={styles.enableButtonText}>Enable</Text>
              </TouchableOpacity>
            )}
            
            {systemPermissionStatus === 'granted' && (
              <View style={styles.statusIndicator}>
                <Text style={styles.statusText}>✓ Enabled</Text>
              </View>
            )}
          </View>
        </View>

        {/* General Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>General Settings</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Sound</Text>
                <Text style={styles.settingDescription}>Play sound for notifications</Text>
              </View>
              <Switch
                value={preferences.soundEnabled}
                onValueChange={(value) => updateGeneralPreference('soundEnabled', value)}
                trackColor={{ false: colors.lightGray, true: colors.accent }}
                thumbColor={colors.white}
                disabled={saving}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Vibration</Text>
                <Text style={styles.settingDescription}>Vibrate for notifications</Text>
              </View>
              <Switch
                value={preferences.vibrationEnabled}
                onValueChange={(value) => updateGeneralPreference('vibrationEnabled', value)}
                trackColor={{ false: colors.lightGray, true: colors.accent }}
                thumbColor={colors.white}
                disabled={saving}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Badge Count</Text>
                <Text style={styles.settingDescription}>Show notification count on app icon</Text>
              </View>
              <Switch
                value={preferences.badgeEnabled}
                onValueChange={(value) => updateGeneralPreference('badgeEnabled', value)}
                trackColor={{ false: colors.lightGray, true: colors.accent }}
                thumbColor={colors.white}
                disabled={saving}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Show Previews</Text>
                <Text style={styles.settingDescription}>Show message content in notifications</Text>
              </View>
              <Switch
                value={preferences.previewEnabled}
                onValueChange={(value) => updateGeneralPreference('previewEnabled', value)}
                trackColor={{ false: colors.lightGray, true: colors.accent }}
                thumbColor={colors.white}
                disabled={saving}
              />
            </View>
          </View>
        </View>

        {/* Quiet Hours */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quiet Hours</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Do Not Disturb</Text>
                <Text style={styles.settingDescription}>
                  {preferences.quietHours.enabled 
                    ? `Mute notifications from ${preferences.quietHours.start} to ${preferences.quietHours.end}`
                    : 'Receive notifications at all hours'
                  }
                </Text>
              </View>
              <Switch
                value={preferences.quietHours.enabled}
                onValueChange={toggleQuietHours}
                trackColor={{ false: colors.lightGray, true: colors.accent }}
                thumbColor={colors.white}
                disabled={saving}
              />
            </View>
          </View>
        </View>

        {/* Notification Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Types</Text>
          <View style={styles.sectionContent}>
            {notificationCategories.map((category) => (
              <View key={category.key} style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>{category.title}</Text>
                  <Text style={styles.settingDescription}>{category.description}</Text>
                </View>
                <Switch
                  value={preferences.categories[category.key]}
                  onValueChange={(value) => updateCategoryPreference(category.key, value)}
                  trackColor={{ false: colors.lightGray, true: colors.accent }}
                  thumbColor={colors.white}
                  disabled={saving}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Help Text */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Need Help?</Text>
          <Text style={styles.helpText}>
            If you're not receiving notifications, make sure they're enabled both in this app and in your device's system settings.
          </Text>
          <TouchableOpacity 
            style={styles.systemSettingsButton}
            onPress={() => Linking.openSettings()}
          >
            <Text style={styles.systemSettingsButtonText}>Open System Settings</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerSpacing} />
      </ScrollView>
      
      {/* Loading Overlay */}
      {saving && (
        <View style={styles.savingOverlay}>
          <ActivityIndicator size="small" color={colors.white} />
          <Text style={styles.savingText}>Saving...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
  permissionCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  permissionInfo: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 4,
  },
  permissionDescription: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 18,
  },
  enableButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  enableButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  statusIndicator: {
    backgroundColor: colors.success,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 18,
  },
  helpSection: {
    marginHorizontal: 20,
    marginTop: 32,
    padding: 20,
    backgroundColor: colors.white,
    borderRadius: 12,
  },
  helpTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 12,
  },
  helpText: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
    marginBottom: 16,
  },
  systemSettingsButton: {
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  systemSettingsButtonText: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  footerSpacing: {
    height: 40,
  },
  savingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomLeftRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  savingText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
});
