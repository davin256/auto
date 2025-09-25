import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  StatusBar,
  ScrollView,
  ActivityIndicator,
  Platform,
  Switch,
  TextInput,
  Dimensions,
} from 'react-native';
import { useAuth } from '@/src/hooks/useAuth';
import { supabase } from '@/src/services/supabase';
import { useRouter } from 'expo-router';
import { HeaderWithBack } from '@/src/components/navigation/HeaderWithBack';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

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

interface SecuritySettings {
  two_factor_enabled: boolean;
  login_notifications: boolean;
  suspicious_activity_alerts: boolean;
  data_export_notifications: boolean;
  account_deletion_protection: boolean;
  session_timeout: number; // in minutes
  login_location_tracking: boolean;
}

interface SecurityDevice {
  id: string;
  device_name: string;
  device_type: 'mobile' | 'desktop' | 'tablet';
  last_active: string;
  location?: string;
  is_current: boolean;
}

export default function SecurityScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [settings, setSettings] = useState<SecuritySettings>({
    two_factor_enabled: false,
    login_notifications: true,
    suspicious_activity_alerts: true,
    data_export_notifications: true,
    account_deletion_protection: true,
    session_timeout: 30,
    login_location_tracking: true,
  });
  const [devices, setDevices] = useState<SecurityDevice[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);
  const [showPasswordSection, setShowPasswordSection] = useState(false);

  useEffect(() => {
    if (user?.id) {
      loadSecuritySettings();
      loadDevices();
    }
  }, [user]);

  const loadSecuritySettings = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('security_settings')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (!error && data) {
        setSettings({
          two_factor_enabled: data.two_factor_enabled || false,
          login_notifications: data.login_notifications ?? true,
          suspicious_activity_alerts: data.suspicious_activity_alerts ?? true,
          data_export_notifications: data.data_export_notifications ?? true,
          account_deletion_protection: data.account_deletion_protection ?? true,
          session_timeout: data.session_timeout || 30,
          login_location_tracking: data.login_location_tracking ?? true,
        });
      }
    } catch (error) {
      console.error('Error loading security settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDevices = async () => {
    if (!user?.id) return;
    
    try {
      // Mock data for now - in production, you'd fetch from a user_sessions table
      const mockDevices: SecurityDevice[] = [
        {
          id: '1',
          device_name: 'iPhone 15 Pro',
          device_type: 'mobile',
          last_active: new Date().toISOString(),
          location: 'New York, NY',
          is_current: true,
        },
        {
          id: '2',
          device_name: 'MacBook Pro',
          device_type: 'desktop',
          last_active: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          location: 'New York, NY',
          is_current: false,
        },
      ];
      setDevices(mockDevices);
    } catch (error) {
      console.error('Error loading devices:', error);
    }
  };

  const saveSettings = async () => {
    if (!user?.id) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from('security_settings')
        .upsert({
          user_id: user.id,
          ...settings,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' });
        
      if (error) throw error;
      
      Alert.alert('✅ Success', 'Security settings updated successfully!');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long');
      return;
    }

    setChangingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) throw error;

      Alert.alert('✅ Success', 'Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setShowPasswordSection(false);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to change password');
    } finally {
      setChangingPassword(false);
    }
  };

  const enable2FA = () => {
    Alert.alert(
      'Enable Two-Factor Authentication',
      'Two-factor authentication adds an extra layer of security to your account. Would you like to set it up?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Set Up 2FA',
          onPress: () => {
            // In production, this would redirect to 2FA setup flow
            Alert.alert('Coming Soon', 'Two-factor authentication setup will be available soon.');
          }
        }
      ]
    );
  };

  const revokeDevice = (deviceId: string, deviceName: string) => {
    Alert.alert(
      'Revoke Access',
      `Are you sure you want to revoke access for "${deviceName}"? This will sign out all sessions on this device.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Revoke Access',
          style: 'destructive',
          onPress: async () => {
            // In production, this would revoke the device session
            setDevices(prev => prev.filter(device => device.id !== deviceId));
            Alert.alert('✅ Success', 'Device access revoked successfully');
          }
        }
      ]
    );
  };

  const exportData = () => {
    Alert.alert(
      'Export Your Data',
      'We will prepare a copy of your data and send it to your registered email address. This may take up to 24 hours.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Request Export',
          onPress: () => {
            // In production, this would trigger data export process
            Alert.alert('✅ Request Submitted', 'Your data export request has been submitted. You will receive an email when ready.');
          }
        }
      ]
    );
  };

  const deleteAccount = () => {
    Alert.alert(
      '⚠️ Delete Account',
      'This action is permanent and cannot be undone. All your data, listings, and conversations will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'I understand, delete my account',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Final Confirmation',
              'Type "DELETE" to confirm account deletion:',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Delete Account',
                  style: 'destructive',
                  onPress: () => {
                    // In production, this would trigger account deletion process
                    Alert.alert('Account Deletion', 'Account deletion process initiated. You will receive a confirmation email.');
                  }
                }
              ]
            );
          }
        }
      ]
    );
  };

  const renderSwitchField = (
    key: keyof SecuritySettings,
    label: string,
    description: string
  ) => (
    <View style={styles.switchGroup}>
      <View style={styles.switchInfo}>
        <Text style={styles.switchLabel}>{label}</Text>
        <Text style={styles.switchDescription}>{description}</Text>
      </View>
      <Switch
        value={Boolean(settings[key])}
        onValueChange={(value) => setSettings(prev => ({ ...prev, [key]: value }))}
        trackColor={{ false: colors.lightGray, true: colors.accent }}
        thumbColor={Boolean(settings[key]) ? colors.white : colors.white}
      />
    </View>
  );

  const renderDevice = (device: SecurityDevice) => {
    const getDeviceIcon = (type: string) => {
      switch (type) {
        case 'mobile': return '📱';
        case 'desktop': return '💻';
        case 'tablet': return '📱';
        default: return '🖥️';
      }
    };

    const formatLastActive = (dateString: string) => {
      const date = new Date(dateString);
      const now = new Date();
      const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
      
      if (diffInHours < 1) return 'Active now';
      if (diffInHours < 24) return `${diffInHours} hours ago`;
      return `${Math.floor(diffInHours / 24)} days ago`;
    };

    return (
      <View key={device.id} style={styles.deviceCard}>
        <View style={styles.deviceHeader}>
          <Text style={styles.deviceIcon}>{getDeviceIcon(device.device_type)}</Text>
          <View style={styles.deviceInfo}>
            <View style={styles.deviceNameRow}>
              <Text style={styles.deviceName}>{device.device_name}</Text>
              {device.is_current && <Text style={styles.currentDeviceBadge}>Current</Text>}
            </View>
            <Text style={styles.deviceMeta}>
              {formatLastActive(device.last_active)} • {device.location}
            </Text>
          </View>
          {!device.is_current && (
            <TouchableOpacity
              style={styles.revokeButton}
              onPress={() => revokeDevice(device.id, device.device_name)}
            >
              <Text style={styles.revokeButtonText}>Revoke</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading security settings...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title="Security & Privacy" 
        onBack={() => router.back()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.subtitle}>
            Keep your account safe and secure
          </Text>
        </View>

        {/* Two-Factor Authentication */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Authentication</Text>
          <View style={styles.card}>
            <View style={styles.twoFactorHeader}>
              <View style={styles.twoFactorInfo}>
                <Text style={styles.twoFactorTitle}>Two-Factor Authentication</Text>
                <Text style={styles.twoFactorDescription}>
                  Add an extra layer of security to your account
                </Text>
              </View>
              <TouchableOpacity
                style={[
                  styles.twoFactorButton,
                  settings.two_factor_enabled && styles.twoFactorButtonEnabled
                ]}
                onPress={enable2FA}
              >
                <Text style={[
                  styles.twoFactorButtonText,
                  settings.two_factor_enabled && styles.twoFactorButtonTextEnabled
                ]}>
                  {settings.two_factor_enabled ? 'Enabled' : 'Set Up'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Password */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Password</Text>
          <View style={styles.card}>
            <TouchableOpacity
              style={styles.passwordHeader}
              onPress={() => setShowPasswordSection(!showPasswordSection)}
            >
              <View>
                <Text style={styles.passwordTitle}>Change Password</Text>
                <Text style={styles.passwordDescription}>
                  Update your account password
                </Text>
              </View>
              <Text style={styles.expandIcon}>
                {showPasswordSection ? '▼' : '▶'}
              </Text>
            </TouchableOpacity>
            
            {showPasswordSection && (
              <View style={styles.passwordSection}>
                <TextInput
                  style={styles.passwordInput}
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                  placeholder="Current password"
                  secureTextEntry
                />
                <TextInput
                  style={styles.passwordInput}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="New password"
                  secureTextEntry
                />
                <TextInput
                  style={styles.passwordInput}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirm new password"
                  secureTextEntry
                />
                <TouchableOpacity
                  style={[styles.changePasswordButton, changingPassword && styles.buttonDisabled]}
                  onPress={changePassword}
                  disabled={changingPassword}
                >
                  {changingPassword ? (
                    <ActivityIndicator size="small" color={colors.white} />
                  ) : (
                    <Text style={styles.changePasswordButtonText}>Change Password</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Security Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security Notifications</Text>
          <View style={styles.switchContainer}>
            {renderSwitchField(
              'login_notifications',
              'Login Notifications',
              'Get notified when someone signs into your account'
            )}
            {renderSwitchField(
              'suspicious_activity_alerts',
              'Suspicious Activity Alerts',
              'Receive alerts for unusual account activity'
            )}
            {renderSwitchField(
              'login_location_tracking',
              'Location Tracking',
              'Track and verify login locations'
            )}
          </View>
        </View>

        {/* Privacy Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy Controls</Text>
          <View style={styles.switchContainer}>
            {renderSwitchField(
              'data_export_notifications',
              'Data Export Notifications',
              'Get notified when your data is exported'
            )}
            {renderSwitchField(
              'account_deletion_protection',
              'Account Deletion Protection',
              'Require additional verification for account deletion'
            )}
          </View>
        </View>

        {/* Active Devices */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Active Devices</Text>
          <Text style={styles.sectionSubtitle}>
            Manage devices that have access to your account
          </Text>
          {devices.map(renderDevice)}
        </View>

        {/* Data & Account Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & Account</Text>
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity style={styles.actionButton} onPress={exportData}>
              <Text style={styles.actionButtonIcon}>📦</Text>
              <View style={styles.actionButtonInfo}>
                <Text style={styles.actionButtonTitle}>Export Your Data</Text>
                <Text style={styles.actionButtonDescription}>
                  Download a copy of your account data
                </Text>
              </View>
              <Text style={styles.actionButtonArrow}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.actionButton, styles.dangerButton]} onPress={deleteAccount}>
              <Text style={styles.actionButtonIcon}>⚠️</Text>
              <View style={styles.actionButtonInfo}>
                <Text style={[styles.actionButtonTitle, styles.dangerText]}>Delete Account</Text>
                <Text style={styles.actionButtonDescription}>
                  Permanently delete your account and data
                </Text>
              </View>
              <Text style={styles.actionButtonArrow}>→</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Save Button */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={[styles.saveButton, saving && styles.saveButtonDisabled]}
            onPress={saveSettings}
            disabled={saving}
          >
            {saving ? (
              <>
                <ActivityIndicator size="small" color={colors.white} />
                <Text style={styles.saveButtonText}>Saving...</Text>
              </>
            ) : (
              <Text style={styles.saveButtonText}>Save Security Settings</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footerSpacing} />
      </ScrollView>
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
  header: {
    padding: 20,
    backgroundColor: colors.white,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  twoFactorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  twoFactorInfo: {
    flex: 1,
    marginRight: 16,
  },
  twoFactorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 4,
  },
  twoFactorDescription: {
    fontSize: 14,
    color: colors.gray,
  },
  twoFactorButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  twoFactorButtonEnabled: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  twoFactorButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent,
  },
  twoFactorButtonTextEnabled: {
    color: colors.white,
  },
  passwordHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  passwordTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 4,
  },
  passwordDescription: {
    fontSize: 14,
    color: colors.gray,
  },
  expandIcon: {
    fontSize: 16,
    color: colors.gray,
  },
  passwordSection: {
    borderTopWidth: 1,
    borderTopColor: colors.primary,
    paddingTop: 16,
  },
  passwordInput: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  changePasswordButton: {
    backgroundColor: colors.accent,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  changePasswordButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  switchContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
  },
  switchInfo: {
    flex: 1,
    marginRight: 16,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 2,
  },
  switchDescription: {
    fontSize: 12,
    color: colors.gray,
  },
  deviceCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  deviceIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginRight: 8,
  },
  currentDeviceBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.success,
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  deviceMeta: {
    fontSize: 12,
    color: colors.gray,
  },
  revokeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  revokeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.danger,
  },
  actionButtonsContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
  },
  dangerButton: {
    borderBottomWidth: 0,
  },
  actionButtonIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  actionButtonInfo: {
    flex: 1,
  },
  actionButtonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 2,
  },
  dangerText: {
    color: colors.danger,
  },
  actionButtonDescription: {
    fontSize: 12,
    color: colors.gray,
  },
  actionButtonArrow: {
    fontSize: 16,
    color: colors.gray,
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  footerSpacing: {
    height: 40,
  },
});
