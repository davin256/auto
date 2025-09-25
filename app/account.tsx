import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  ScrollView,
  ActivityIndicator,
  Platform,
  Switch,
  Image,
  Dimensions,
} from 'react-native';
import { useAuth } from '@/src/hooks/useAuth';
import { supabase } from '@/src/services/supabase';
import * as ImagePicker from 'expo-image-picker';
import { imageUploadService } from '@/src/services/imageUploadService';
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

interface UserProfile {
  full_name: string;
  phone_number: string;
  email: string;
  avatar_url: string;
  bio: string;
  location: string;
  website: string;
  notifications_enabled: boolean;
  email_notifications: boolean;
  push_notifications: boolean;
  marketing_emails: boolean;
}

export default function AccountScreen() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile>({
    full_name: '',
    phone_number: '',
    email: '',
    avatar_url: '',
    bio: '',
    location: '',
    website: '',
    notifications_enabled: true,
    email_notifications: true,
    push_notifications: true,
    marketing_emails: false,
  });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (user?.id) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    try {
      // Load user data from auth and profile table
      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      setProfile({
        full_name: user.full_name || '',
        phone_number: user.phone_number || '',
        email: user.email || '',
        avatar_url: profileData?.avatar_url || '',
        bio: profileData?.bio || '',
        location: profileData?.location || '',
        website: profileData?.website || '',
        notifications_enabled: profileData?.notifications_enabled ?? true,
        email_notifications: profileData?.email_notifications ?? true,
        push_notifications: profileData?.push_notifications ?? true,
        marketing_emails: profileData?.marketing_emails ?? false,
      });
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!profile.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    }
    
    if (!profile.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (profile.phone_number && !/^[\+]?[1-9][\d]{0,15}$/.test(profile.phone_number.replace(/\s/g, ''))) {
      newErrors.phone_number = 'Please enter a valid phone number';
    }
    
    if (profile.website && !/^https?:\/\/.+\..+/.test(profile.website)) {
      newErrors.website = 'Please enter a valid website URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const save = async () => {
    if (!user?.id || !validateForm()) return;
    
    setSaving(true);
    try {
      // Update auth metadata
      const { error: authError } = await supabase.auth.updateUser({
        data: { full_name: profile.full_name }
      });
      
      if (authError) throw authError;

      // Update or insert profile data
      const profileData = {
        user_id: user.id,
        bio: profile.bio,
        location: profile.location,
        website: profile.website,
        avatar_url: profile.avatar_url,
        notifications_enabled: profile.notifications_enabled,
        email_notifications: profile.email_notifications,
        push_notifications: profile.push_notifications,
        marketing_emails: profile.marketing_emails,
        updated_at: new Date().toISOString(),
      };

      const { error: profileError } = await supabase
        .from('user_profiles')
        .upsert(profileData, { onConflict: 'user_id' });
        
      if (profileError) throw profileError;
      
      Alert.alert('✅ Success', 'Your profile has been updated successfully!');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const uploadAvatar = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Please allow access to your photo library.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setUploadingAvatar(true);
        // console.log('started');
        const asset = result.assets[0];
        const imageAsset = {
          uri: asset.uri,
          fileName: asset.fileName || 'avatar.jpg',
          type: asset.mimeType || 'image/jpeg',
          fileSize: asset.fileSize
        };
        // console.log('started 2');
        const uploadResult = await imageUploadService.uploadImage(imageAsset, {
          bucket: 'avatars',
          path: user?.id
        });

        // console.log(uploadResult);

        if (uploadResult.success && uploadResult.data) {
          setProfile(prev => ({ ...prev, avatar_url: uploadResult.data!.publicUrl }));
        } else {
          throw new Error(uploadResult.error?.message || 'Upload failed');
        }
      }
    } catch (error: any) {
      Alert.alert('Upload Error', error.message || 'Failed to upload avatar');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: () => signOut()
        }
      ]
    );
  };

  const renderInputField = (
    key: keyof UserProfile,
    label: string,
    placeholder: string,
    options?: {
      multiline?: boolean;
      keyboardType?: any;
      editable?: boolean;
    }
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          options?.multiline && styles.textArea,
          errors[key] && styles.inputError,
          options?.editable === false && styles.inputDisabled
        ]}
        value={String(profile[key] || '')}
        onChangeText={(value) => {
          setProfile(prev => ({ ...prev, [key]: value }));
          if (errors[key]) {
            setErrors(prev => ({ ...prev, [key]: '' }));
          }
        }}
        placeholder={placeholder}
        multiline={options?.multiline}
        numberOfLines={options?.multiline ? 4 : 1}
        keyboardType={options?.keyboardType || 'default'}
        textAlignVertical={options?.multiline ? 'top' : 'center'}
        editable={options?.editable !== false}
      />
      {errors[key] && <Text style={styles.errorText}>{errors[key]}</Text>}
    </View>
  );

  const renderSwitchField = (
    key: keyof UserProfile,
    label: string,
    description?: string
  ) => (
    <View style={styles.switchGroup}>
      <View style={styles.switchInfo}>
        <Text style={styles.switchLabel}>{label}</Text>
        {description && <Text style={styles.switchDescription}>{description}</Text>}
      </View>
      <Switch
        value={Boolean(profile[key])}
        onValueChange={(value) => setProfile(prev => ({ ...prev, [key]: value }))}
        trackColor={{ false: colors.lightGray, true: colors.accent }}
        thumbColor={Boolean(profile[key]) ? colors.white : colors.white}
      />
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title="Account Settings" 
        onBack={() => router.back()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.subtitle}>Manage your personal information</Text>
        </View>

        {/* Avatar Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Photo</Text>
          <View style={styles.avatarContainer}>
            <TouchableOpacity style={styles.avatarWrapper} onPress={uploadAvatar}>
              {profile.avatar_url ? (
                <Image source={{ uri: profile.avatar_url }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarPlaceholderText}>
                    {profile.full_name.charAt(0).toUpperCase() || '?'}
                  </Text>
                </View>
              )}
              {uploadingAvatar && (
                <View style={styles.avatarOverlay}>
                  <ActivityIndicator size="small" color={colors.white} />
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.changeAvatarButton} onPress={uploadAvatar}>
              <Text style={styles.changeAvatarText}>Change Photo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          {renderInputField('full_name', 'Full Name', 'Enter your full name')}
          {renderInputField('email', 'Email', 'Enter your email address', {
            keyboardType: 'email-address',
            editable: false
          })}
          {renderInputField('phone_number', 'Phone Number', 'Enter your phone number', {
            keyboardType: 'phone-pad'
          })}
          {renderInputField('bio', 'Bio', 'Tell us about yourself...', {
            multiline: true
          })}
          {renderInputField('location', 'Location', 'City, State/Country')}
          {renderInputField('website', 'Website', 'https://yourwebsite.com')}
        </View>

        {/* Notification Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Preferences</Text>
          <View style={styles.switchContainer}>
            {renderSwitchField(
              'notifications_enabled',
              'Enable Notifications',
              'Receive notifications from the app'
            )}
            {renderSwitchField(
              'push_notifications',
              'Push Notifications',
              'Get notified about important updates'
            )}
            {renderSwitchField(
              'email_notifications',
              'Email Notifications',
              'Receive notifications via email'
            )}
            {renderSwitchField(
              'marketing_emails',
              'Marketing Emails',
              'Receive promotional emails and updates'
            )}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={[styles.saveButton, saving && styles.saveButtonDisabled]}
            onPress={save}
            disabled={saving}
          >
            {saving ? (
              <>
                <ActivityIndicator size="small" color={colors.white} />
                <Text style={styles.saveButtonText}>Saving...</Text>
              </>
            ) : (
              <Text style={styles.saveButtonText}>Save Changes</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
            <Text style={styles.signOutButtonText}>Sign Out</Text>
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
    marginBottom: 16,
  },
  avatarContainer: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholderText: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.white,
  },
  avatarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 50,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  changeAvatarButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  changeAvatarText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.accent,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.darkGray,
  },
  inputError: {
    borderColor: colors.danger,
  },
  inputDisabled: {
    backgroundColor: '#F8F8F8',
    color: colors.gray,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  errorText: {
    fontSize: 12,
    color: colors.danger,
    marginTop: 4,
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
  saveButton: {
    flexDirection: 'row',
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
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
  signOutButton: {
    backgroundColor: colors.white,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.danger,
  },
  signOutButtonText: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: '600',
  },
  footerSpacing: {
    height: 40,
  },
});
