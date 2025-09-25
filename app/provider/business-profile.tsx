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
  KeyboardAvoidingView,
  Image,
} from 'react-native';
import { useAuth } from '@/src/hooks/useAuth';
import { supabase } from '@/src/services/supabase';
import { imageUploadService } from '@/src/services/imageUploadService';
import * as ImagePicker from 'expo-image-picker';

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

const businessTypes = [
  'Auto Repair Shop',
  'Mobile Mechanic',
  'Dealership Service',
  'Specialty Shop',
  'Tire & Wheel Shop',
  'Body Shop',
  'Parts Store',
  'Detailing Service',
  'Towing Service',
  'Other'
];

export default function BusinessProfileScreen() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    business_name: '',
    business_type: '',
    description: '',
    phone_number: '',
    address: '',
    city: '',
    state: '',
    zip_code: '',
    website: '',
    years_in_business: '',
    specializations: '',
    service_area_radius: '25',
    insurance_info: '',
    license_number: '',
    logo_url: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!user?.id) return;
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    try {
      const { data } = await supabase
        .from('provider_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (data) {
        setForm({
          business_name: data.business_name || '',
          business_type: data.business_type || '',
          description: data.description || '',
          phone_number: data.phone_number || '',
          address: data.address || '',
          city: data.city || '',
          state: data.state || '',
          zip_code: data.zip_code || '',
          website: data.website || '',
          years_in_business: data.years_in_business?.toString() || '',
          specializations: data.specializations || '',
          service_area_radius: data.service_area_radius?.toString() || '25',
          insurance_info: data.insurance_info || '',
          license_number: data.license_number || '',
          logo_url: data.logo_url || ''
        });
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!form.business_name.trim()) {
      newErrors.business_name = 'Business name is required';
    }
    
    if (!form.business_type) {
      newErrors.business_type = 'Please select a business type';
    }
    
    if (!form.phone_number.trim()) {
      newErrors.phone_number = 'Phone number is required';
    } else if (!/^\+?[\d\s\-\(\)]{10,}$/.test(form.phone_number)) {
      newErrors.phone_number = 'Please enter a valid phone number';
    }
    
    if (!form.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!form.city.trim()) {
      newErrors.city = 'City is required';
    }
    
    if (form.website && !/^https?:\/\/.+\..+/.test(form.website)) {
      newErrors.website = 'Please enter a valid website URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const save = async () => {
    if (!user?.id || !validateForm()) return;
    
    setSaving(true);
    try {
      const profileData = {
        user_id: user.id,
        business_name: form.business_name.trim(),
        business_type: form.business_type,
        description: form.description.trim(),
        phone_number: form.phone_number.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        zip_code: form.zip_code.trim(),
        website: form.website.trim(),
        years_in_business: form.years_in_business ? parseInt(form.years_in_business) : null,
        specializations: form.specializations.trim(),
        service_area_radius: parseInt(form.service_area_radius),
        insurance_info: form.insurance_info.trim(),
        license_number: form.license_number.trim(),
        logo_url: form.logo_url,
        verification_status: 'pending',
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('provider_profiles')
        .upsert(profileData, { onConflict: 'user_id' });
        
      if (error) throw error;
      
      Alert.alert('✅ Saved', 'Your business profile has been updated successfully!');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const uploadLogo = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Please allow access to your photo library to upload a logo.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setUploadingLogo(true);
        
        const asset = result.assets[0];
        const imageAsset = {
          uri: asset.uri,
          fileName: asset.fileName || 'logo.jpg',
          type: asset.mimeType || 'image/jpeg',
          fileSize: asset.fileSize
        };

        const uploadResult = await imageUploadService.uploadImage(imageAsset, {
          bucket: 'business-logos',
          path: `${user?.id}`
        });

        if (uploadResult.success && uploadResult.data) {
          setForm(prev => ({ ...prev, logo_url: uploadResult.data!.publicUrl }));
        } else {
          throw new Error(uploadResult.error?.message || 'Upload failed');
        }
      }
    } catch (error: any) {
      Alert.alert('Upload Error', error.message || 'Failed to upload logo');
    } finally {
      setUploadingLogo(false);
    }
  };

  const renderBusinessTypeSelector = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Business Type</Text>
      <View style={styles.businessTypeGrid}>
        {businessTypes.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.businessTypeCard,
              form.business_type === type && styles.businessTypeCardSelected
            ]}
            onPress={() => {
              setForm(prev => ({ ...prev, business_type: type }));
              setErrors(prev => ({ ...prev, business_type: '' }));
            }}
          >
            <Text style={[
              styles.businessTypeText,
              form.business_type === type && styles.businessTypeTextSelected
            ]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {errors.business_type && <Text style={styles.errorText}>{errors.business_type}</Text>}
    </View>
  );

  const renderInputField = (
    key: string,
    label: string,
    placeholder: string,
    multiline = false,
    keyboardType: any = 'default'
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.textArea,
          errors[key] && styles.inputError
        ]}
        value={(form as any)[key]}
        onChangeText={(value) => {
          setForm(prev => ({ ...prev, [key]: value }));
          if (errors[key]) {
            setErrors(prev => ({ ...prev, [key]: '' }));
          }
        }}
        placeholder={placeholder}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        keyboardType={keyboardType}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
      {errors[key] && <Text style={styles.errorText}>{errors[key]}</Text>}
    </View>
  );

  if (loading) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Business Profile</Text>
      {([
        { key: 'business_name', label: 'Business Name' },
        { key: 'business_type', label: 'Business Type' },
        { key: 'phone_number', label: 'Phone Number' },
        { key: 'address', label: 'Address' },
        { key: 'city', label: 'City' },
      ] as const).map(({ key, label }) => (
        <View key={key} style={{ marginTop: 12 }}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            style={styles.input}
            value={(form as any)[key]}
            onChangeText={(v) => setForm(prev => ({ ...prev, [key]: v }))}
          />
        </View>
      ))}
      <View style={{ marginTop: 12 }}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
          value={form.description}
          onChangeText={(v) => setForm(prev => ({ ...prev, description: v }))}
          multiline
        />
      </View>
      <TouchableOpacity style={[styles.button, saving && { opacity: 0.6 }]} onPress={save} disabled={saving}>
        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 8 },
  label: { fontSize: 14, fontWeight: '700', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12 },
  button: { backgroundColor: '#007AFF', padding: 14, borderRadius: 10, marginTop: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
  // Added styles referenced in JSX
  section: { marginTop: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  businessTypeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  businessTypeCard: { paddingVertical: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: '#ddd', borderRadius: 10 },
  businessTypeCardSelected: { borderColor: '#007AFF', backgroundColor: '#E6F0FF' },
  businessTypeText: { color: '#333' },
  businessTypeTextSelected: { color: '#007AFF', fontWeight: '600' },
  errorText: { color: '#E74C3C', marginTop: 4 },
  inputGroup: { marginTop: 12 },
  textArea: { height: 120, textAlignVertical: 'top' as const },
  inputError: { borderColor: '#E74C3C' },
});
