import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  InteractionManagerStatic,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { colors, spacing, typography } from '@/src/constants/theme';
import {
  LogOut,
  Camera,
  Settings,
  CircleUser as UserCircle,
  ShieldCheck,
  Phone,
  Mail,
} from 'lucide-react-native';
import type { User } from '@/src/models/User';
type ClientVehicle = { id: bigint; model: string; year: number; color: string };

export default function ProfileScreen() {
  const router = useRouter();
  const { user, userRole, signOut } = useAuth();

  const [profileData, setProfileData] = useState<User | null>(null);
  const [vehicleData, setVehicleData] = useState<ClientVehicle | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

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
    } catch (error) {
      console.error('Error fetching profile data:', error);
      Alert.alert('Error', 'Failed to load profile');
    } finally {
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
      } else {
        setVehicleData(null);
      }
    } catch (error) {
      console.error('Error fetching vehicle data:', error);
    }
  };

  const updateProfile = async () => {
    if (!fullName.trim()) {
      Alert.alert('Validation', 'Full name cannot be empty');
      return;
    }
    setLoading(true);
    try {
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
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const updateVehicle = async () => {
    if (!carModel.trim() || !carYear.trim() || !carColor.trim()) return;

    try {
      const yearNumber = parseInt(carYear);
      if (isNaN(yearNumber) || yearNumber < 1900 || yearNumber > new Date().getFullYear()) {
        Alert.alert('Invalid Year', 'Please enter a valid year for your vehicle');
        return;
      }

      if (vehicleData) {
        await supabase
          .from('client_vehicles')
          .update({
            model: carModel,
            year: yearNumber,
            color: carColor,
          })
          .eq('id', vehicleData.id);
      } else {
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
      Alert.alert('Error', 'Failed to update vehicle information');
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
        Alert.alert('Image Selected', 'Image upload will be implemented in production.');
        console.log('Selected image uri:', uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to select image');
    }
  };

  const handleSignOut = async () => {
    const { success } = await signOut();
    if (success) {
      router.replace('/login');
    }
  };

  const renderProfileView = () => (
    <View style={styles.profileSection}>
      <View style={styles.profileHeader}>
        <TouchableOpacity style={styles.avatarContainer} onPress={pickImage} activeOpacity={0.7}>
          {profileData?.avatar_url ? (
            <Image source={{ uri: profileData.avatar_url }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <UserCircle size={56} color={colors.primary[500]} />
            </View>
          )}
          <View style={styles.cameraIconWrapper}>
            <Camera size={14} color={colors.black} />
          </View>
        </TouchableOpacity>
        <Text style={styles.profileName}>{profileData?.full_name || 'User'}</Text>
        <View style={styles.profileRoleContainer}>
          <ShieldCheck size={18} color={colors.secondary[500]} />
          <Text style={styles.profileRoleText}>
            {userRole === 'client' ? 'Client' : 'Service Provider'}
          </Text>
        </View>
      </View>

      <View style={styles.contactInfo}>
        <View style={styles.infoRow}>
          <Mail size={20} color={colors.gray[600]} />
          <Text style={styles.infoText}>{profileData?.email}</Text>
        </View>
        {profileData?.phone_number && (
          <View style={styles.infoRow}>
            <Phone size={20} color={colors.gray[600]} />
            <Text style={styles.infoText}>{profileData.phone_number}</Text>
          </View>
        )}
      </View>

      {userRole === 'client' && vehicleData && (
        <View style={styles.vehicleSection}>
          <Text style={styles.sectionTitle}>Vehicle Information</Text>
          <View style={styles.vehicleDetails}>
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

      <Button
        title="Edit Profile"
        onPress={() => setIsEditing(true)}
        variant="outline"
        style={[styles.editButton, { borderColor: 'black' }]}
        textStyle={{ color: 'black' }}
        fullWidth
      />
    </View>
  );

  const renderEditForm = () => (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.editForm}
    >
      <ScrollView keyboardShouldPersistTaps="handled">
        <Text style={styles.formTitle}>Edit Profile</Text>

        <Input label="Full Name" value={fullName} onChangeText={setFullName} />
        <Input label="Phone Number" value={phoneNumber} onChangeText={setPhoneNumber} />

        {userRole === 'client' && (
          <>
            <Text style={styles.sectionTitle}>Vehicle Information</Text>
            <Input label="Car Model" value={carModel} onChangeText={setCarModel} />
            <Input label="Year of Manufacture" value={carYear} onChangeText={setCarYear} />
            <Input label="Car Color" value={carColor} onChangeText={setCarColor} />
          </>
        )}

        <View style={styles.formButtons}>
          <Button
            title="Cancel"
            onPress={() => setIsEditing(false)}
            variant="outline"
            style={[styles.cancelButton, { borderColor: 'black' }]}
            textStyle={{ color: 'black' }}
          />
          <Button
            title="Save Changes"
            onPress={updateProfile}
            loading={loading}
            style={[styles.saveButton, { backgroundColor: 'black' }]}
            textStyle={{ color: 'white' }}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Profile</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings size={24} color={colors.gray[700]} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="black" />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {isEditing ? renderEditForm() : renderProfileView()}
          <View style={styles.actionsSection}>
            <Button
              title="Log Out"
              onPress={handleSignOut}
              variant="outline"
              icon={<LogOut size={20} color={colors.error[600]} />}
              textStyle={{ color: colors.error[600] }}
              style={styles.logoutButton}
              fullWidth
            />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
    elevation: 3,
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
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIconWrapper: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: colors.primary[600],
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.black,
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
  profileRoleText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
    color: colors.secondary[700],
    marginLeft: spacing.xs,
  },
  contactInfo: {
    marginBottom: spacing.xl,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  infoText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
    marginLeft: spacing.md,
    flexShrink: 1,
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
  vehicleDetails: {
    backgroundColor: colors.gray[50],
    borderRadius: 10,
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
    flex: 1,
  },
  formTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xl,
    textAlign: 'center',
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
