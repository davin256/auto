import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { colors, spacing, typography } from '@/src/constants/theme';
import { LogOut, Camera, Settings, CircleUser as UserCircle, ShieldCheck, Phone, Mail, User as UserIcon } from 'lucide-react-native';
import type { User } from '@/src/models/User';
// Minimal client vehicle type for profile view
// type ClientVehicle = { model: string; year: number; color: string };
import type { ClientVehicle } from '@/src/types/models';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, userRole, signOut } = useAuth();
  const [profileData, setProfileData] = useState<User | null>(null);
  const [vehicleData, setVehicleData] = useState<ClientVehicle | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form state
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [carColor, setCarColor] = useState('');

  useEffect(() => {
    if (user) {
      fetchProfileData();
      if (userRole === 'client') {
        fetchVehicleData();
      }
    }
  }, [user, userRole]);

  const fetchProfileData = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user?.id)
        .single();

      if (error) throw error;

      setProfileData(data);
      setFullName(data.full_name);
      setPhoneNumber(data.phone_number || '');
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile data:', error);
      setLoading(false);
    }
  };

  const fetchVehicleData = async () => {
    try {
      const { data, error } = await supabase
        .from('client_vehicles')
        .select('*')
        .eq('user_id', user?.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setVehicleData(data);
        setCarModel(data.model);
        setCarYear(data.year.toString());
        setCarColor(data.color);
      }
    } catch (error) {
      console.error('Error fetching vehicle data:', error);
    }
  };

  const updateProfile = async () => {
    try {
      setLoading(true);

      const { error } = await supabase
        .from('users')
        .update({
          full_name: fullName,
          phone_number: phoneNumber,
        })
        .eq('id', user?.id);

      if (error) throw error;

      if (userRole === 'client') {
        await updateVehicle();
      }

      await fetchProfileData();
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const updateVehicle = async () => {
    if (!carModel || !carYear || !carColor) return;

    try {
      const yearNumber = parseInt(carYear);

      if (isNaN(yearNumber)) {
        Alert.alert('Invalid Year', 'Please enter a valid year for your vehicle');
        return;
      }

      if (vehicleData) {
        // Update existing vehicle
        await supabase
          .from('client_vehicles')
          .update({
            model: carModel,
            year: yearNumber,
            color: carColor,
          })
          .eq('id', vehicleData.id);
      } else {
        // Create new vehicle
        await supabase
          .from('client_vehicles')
          .insert({
            user_id: user?.id as string,
            model: carModel,
            year: yearNumber,
            color: carColor,
            images: [],
          });
      }

      await fetchVehicleData();
    } catch (error) {
      console.error('Error updating vehicle:', error);
      throw error;
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;
        // In a real app, you would upload this to Supabase storage
        console.log('Would upload image:', uri);
        Alert.alert('Image Selected', 'Image upload functionality would be implemented in a production app');
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to select image');
    }
  };

  const handleSignOut = async () => {
    const { success } = await signOut();
    if (success) {
      console.log('Signed out successfully');
    }
  };

  const renderProfileSection = () => (
    <View style={styles.profileSection}>
      <View style={styles.profileHeader}>
        <TouchableOpacity style={styles.avatarContainer} onPress={pickImage}>
          {profileData?.avatar_url ? (
            <Image source={{ uri: profileData.avatar_url }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <UserCircle size={48} color={colors.primary[500]} />
            </View>
          )}
          <View style={styles.cameraButton}>
            <Camera size={14} color={colors.white} />
          </View>
        </TouchableOpacity>
        <Text style={styles.profileName}>{profileData?.full_name}</Text>
        <View style={styles.profileRoleContainer}>
          <ShieldCheck size={16} color={colors.secondary[500]} />
          <Text style={styles.profileRole}>
            {userRole === 'client' ? 'Client' : 'Service Provider'}
          </Text>
        </View>
      </View>

      <View style={styles.profileInfo}>
        <View style={styles.infoItem}>
          <Mail size={18} color={colors.gray[500]} />
          <Text style={styles.infoText}>{profileData?.email}</Text>
        </View>
        {profileData?.phone_number && (
          <View style={styles.infoItem}>
            <Phone size={18} color={colors.gray[500]} />
            <Text style={styles.infoText}>{profileData.phone_number}</Text>
          </View>
        )}
      </View>

      {userRole === 'client' && vehicleData && !isEditing && (
        <View style={styles.vehicleSection}>
          <Text style={styles.sectionTitle}>Vehicle Information</Text>
          <View style={styles.vehicleInfo}>
            <Text style={styles.vehicleDetail}>
              <Text style={styles.vehicleLabel}>Model: </Text>
              {vehicleData.model}
            </Text>
            <Text style={styles.vehicleDetail}>
              <Text style={styles.vehicleLabel}>Year: </Text>
              {vehicleData.year}
            </Text>
            <Text style={styles.vehicleDetail}>
              <Text style={styles.vehicleLabel}>Color: </Text>
              {vehicleData.color}
            </Text>
          </View>
        </View>
      )}

      {!isEditing && (
        <Button
          title="Edit Profile"
          onPress={() => setIsEditing(true)}
          variant="outline"
          style={styles.editButton}
          fullWidth
        />
      )}
    </View>
  );

  const renderEditForm = () => (
    <View style={styles.editForm}>
      <Text style={styles.formTitle}>Edit Profile</Text>

      <Input
        label="Full Name"
        value={fullName}
        onChangeText={setFullName}
        placeholder="Enter your full name"
      />

      <Input
        label="Phone Number"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        placeholder="Enter your phone number"
        keyboardType="phone-pad"
      />

      {userRole === 'client' && (
        <>
          <Text style={styles.sectionTitle}>Vehicle Information</Text>

          <Input
            label="Car Model"
            value={carModel}
            onChangeText={setCarModel}
            placeholder="Enter your car model"
          />

          <Input
            label="Year of Manufacture"
            value={carYear}
            onChangeText={setCarYear}
            placeholder="Enter year of manufacture"
            keyboardType="numeric"
          />

          <Input
            label="Car Color"
            value={carColor}
            onChangeText={setCarColor}
            placeholder="Enter your car color"
          />
        </>
      )}

      <View style={styles.formButtons}>
        <Button
          title="Cancel"
          onPress={() => setIsEditing(false)}
          variant="outline"
          style={styles.cancelButton}
        />
        <Button
          title="Save Changes"
          onPress={updateProfile}
          loading={loading}
          style={styles.saveButton}
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Profile</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings size={24} color={colors.gray[700]} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {isEditing ? renderEditForm() : renderProfileSection()}

        <View style={styles.actionsSection}>
          <Button
            title="Log Out"
            onPress={handleSignOut}
            variant="outline"
            icon={<LogOut size={20} color={colors.error[500]} />}
            textStyle={{ color: colors.error[500] }}
            style={styles.logoutButton}
            fullWidth
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  headerTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
  },
  settingsButton: {
    padding: spacing.sm,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  profileSection: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    shadowColor: colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: spacing.md,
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
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  profileName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  profileRoleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary[50],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 16,
  },
  profileRole: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
    color: colors.secondary[700],
    marginLeft: spacing.xs,
  },
  profileInfo: {
    marginBottom: spacing.xl,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  infoText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
    marginLeft: spacing.md,
  },
  vehicleSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body2.fontSize,
    color: colors.gray[800],
    marginBottom: spacing.md,
  },
  vehicleInfo: {
    backgroundColor: colors.gray[50],
    borderRadius: 8,
    padding: spacing.lg,
  },
  vehicleDetail: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
    marginBottom: spacing.sm,
  },
  vehicleLabel: {
    fontFamily: 'Inter-SemiBold',
    color: colors.gray[800],
  },
  editButton: {
    marginTop: spacing.md,
  },
  editForm: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    shadowColor: colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  formTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xl,
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  cancelButton: {
    flex: 1,
    marginRight: spacing.sm,
  },
  saveButton: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  actionsSection: {
    marginTop: spacing.xl,
  },
  logoutButton: {
    borderColor: colors.error[300],
  },
});
