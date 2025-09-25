import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, TextInput, Platform, Alert, ActivityIndicator, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import type { Category, Listing } from '@/src/types/models';
import { supabase } from '@/src/services/supabase';
import { getListing as getListingApi } from '@/src/services/marketplace/api';
import * as ImagePicker from 'expo-image-picker';
import { ImageUploadService } from '@/src/services/imageUploadService';
import type { ImageAsset } from '@/src/types/images';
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


export default function EditListingScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user, userRole, loading: authLoading } = useAuth();
  const isProvider = userRole === 'provider';

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [listing, setListing] = useState<Listing | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: undefined as number | undefined,
    priceType: 'fixed' as 'fixed' | 'negotiable' | 'quote',
    categoryId: '',
    location: '',
    status: 'pending' as 'pending' | 'active' | 'paused' | 'rejected',
  });

  useEffect(() => {
    if (!id || Array.isArray(id)) return;
    loadData(id);
  }, [id]);

  const loadData = async (listingId: string) => {
    setLoading(true);
    try {
      const [{ data, error }, cats] = await Promise.all([
        getListingApi(listingId),
        supabase.from('categories').select('*').order('name'),
      ]);

      if (!error && data) {
        setListing(data as Listing);
        setFormData({
          title: data.title,
          description: data.description,
          price: data.price ?? undefined,
          priceType: data.price_type as any,
          categoryId: data.category_id,
          location: String((data as any).location ?? ''),
          status: data.status as any,
        });
        setImages((data.images as any) || []);
      }
      if (!cats.error) setCategories((cats.data || []) as Category[]);
    } catch (e) {
      console.error('Error loading listing:', e);
      Alert.alert('Error', 'Failed to load listing');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.categoryId) newErrors.categoryId = 'Category is required';
    if (formData.priceType === 'fixed' && (!formData.price || formData.price <= 0)) newErrors.price = 'Valid price required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!listing?.id) return;
    if (!validateForm()) return;
    if (!user?.id) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }
    setSaving(true);
    try {
      // Ensure owner
      if (listing.provider_id !== user.id) {
        Alert.alert('Error', 'You can only edit your own listing');
        return;
      }

      const patch: any = {
        title: formData.title,
        description: formData.description,
        price: formData.price,
        price_type: formData.priceType,
        category_id: formData.categoryId,
        location: formData.location,
        status: formData.status,
      };

      const { data, error } = await supabase.from('listings').update({ ...patch, images }).eq('id', listing.id).select('*').single();
      if (!error && data) {
        Alert.alert('Saved', 'Listing updated successfully', [
          { text: 'OK', onPress: () => router.replace('/(tabs)/listings' as any) },
        ]);
      } else {
        Alert.alert('Error', error?.message || 'Failed to update listing');
      }
    } catch (e) {
      console.error('Save error:', e);
      Alert.alert('Error', 'Failed to update listing');
    } finally {
      setSaving(false);
    }
  };

  const handlePickImages = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permission.status !== 'granted') {
        Alert.alert('Permission required', 'Please allow photo library access.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 0.8,
      });
      if (result.canceled) return;
      setUploading(true);
      const uploader = ImageUploadService.getInstance();
      const uploaded: string[] = [];
      const assets = (result.assets || []).map(a => ({ uri: a.uri, fileName: a.fileName, fileSize: a.fileSize } as ImageAsset));
      for (const asset of assets) {
        const res = await uploader.uploadImage(asset, { bucket: 'listings', path: user?.id || 'temp' });
        if (res.success && res.data) uploaded.push(res.data.publicUrl);
      }
      setImages(prev => [...prev, ...uploaded]);
    } catch (e) {
      console.error('Image pick/upload failed', e);
      Alert.alert('Error', 'Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  if (authLoading) return null;
  if (!isProvider) {
    return (
      <View style={styles.redirectContainer}>
        <Text style={styles.redirectText}>Provider access only</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading listing...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title="Edit Listing" 
        onBack={() => router.back()}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        <View style={styles.content}>
          {/* Images */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Images</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {images.map((uri) => (
                <Image key={uri} source={{ uri }} style={{ width: 64, height: 64, borderRadius: 8 }} />
              ))}
            </View>
            <TouchableOpacity style={[styles.imageButton, uploading && { opacity: 0.6 }]} disabled={uploading} onPress={handlePickImages}>
              <Text style={styles.imageButtonText}>{uploading ? 'Uploading...' : '+ Add Images'}</Text>
            </TouchableOpacity>
          </View>
          {/* Title */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Title *</Text>
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              value={formData.title}
              onChangeText={(text) => {
                setFormData(prev => ({ ...prev, title: text }));
                if (errors.title) setErrors(prev => ({ ...prev, title: '' }));
              }}
              placeholder="e.g., Professional Oil Change Service"
              placeholderTextColor={colors.lightGray}
              maxLength={100}
            />
            {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
          </View>

          {/* Category */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Category *</Text>
            <View style={[styles.pickerContainer, errors.categoryId && styles.inputError]}>
              <Picker
                selectedValue={formData.categoryId}
                onValueChange={(value) => {
                  setFormData(prev => ({ ...prev, categoryId: value as string }));
                  if (errors.categoryId) setErrors(prev => ({ ...prev, categoryId: '' }));
                }}
                style={styles.picker}
              >
                <Picker.Item label="Select a category..." value="" />
                {categories.map((category) => (
                  <Picker.Item key={category.id} label={`${category.name}`} value={category.id} />
                ))}
              </Picker>
            </View>
            {errors.categoryId && <Text style={styles.errorText}>{errors.categoryId}</Text>}
          </View>

          {/* Description */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description *</Text>
            <TextInput
              style={[styles.textArea, errors.description && styles.inputError]}
              value={formData.description}
              onChangeText={(text) => {
                setFormData(prev => ({ ...prev, description: text }));
                if (errors.description) setErrors(prev => ({ ...prev, description: '' }));
              }}
              placeholder="Describe your service or product in detail..."
              placeholderTextColor={colors.lightGray}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              maxLength={1000}
            />
            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
          </View>

          {/* Pricing Type */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Pricing Type *</Text>
            <View style={styles.priceTypeContainer}>
              {(['fixed', 'negotiable', 'quote'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[styles.priceTypeButton, formData.priceType === type && styles.priceTypeButtonActive]}
                  onPress={() => setFormData(prev => ({ ...prev, priceType: type }))}
                >
                  <Text style={[styles.priceTypeText, formData.priceType === type && styles.priceTypeTextActive]}>
                    {type === 'fixed' ? 'Fixed Price' : type === 'negotiable' ? 'Negotiable' : 'Get Quote'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Price */}
          {formData.priceType !== 'quote' && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Price {formData.priceType === 'fixed' ? '*' : '(optional)'}</Text>
              <View style={styles.priceInputContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={[styles.priceInput, errors.price && styles.inputError]}
                  value={formData.price?.toString() || ''}
                  onChangeText={(text) => {
                    const numericValue = text.replace(/[^0-9.]/g, '');
                    setFormData(prev => ({ ...prev, price: numericValue ? parseFloat(numericValue) : undefined }));
                    if (errors.price) setErrors(prev => ({ ...prev, price: '' }));
                  }}
                  placeholder="0.00"
                  placeholderTextColor={colors.lightGray}
                  keyboardType="numeric"
                />
              </View>
              {errors.price && <Text style={styles.errorText}>{errors.price}</Text>}
            </View>
          )}

          {/* Location */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Location (optional)</Text>
            <TextInput
              style={styles.input}
              value={formData.location}
              onChangeText={(text) => setFormData(prev => ({ ...prev, location: text }))}
              placeholder="City or area"
              placeholderTextColor={colors.lightGray}
            />
          </View>

          {/* Status */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Status</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={formData.status}
                onValueChange={(value) => setFormData(prev => ({ ...prev, status: value as any }))}
                style={styles.picker}
                itemStyle={styles.pickerItem}
                dropdownIconColor={colors.darkGray}
              >
                <Picker.Item label="Pending" value="pending" color={colors.darkGray} />
                <Picker.Item label="Active" value="active" color={colors.darkGray} />
                <Picker.Item label="Paused" value="paused" color={colors.darkGray} />
                <Picker.Item label="Rejected" value="rejected" color={colors.darkGray} />
              </Picker>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity style={[styles.saveButton, saving && { opacity: 0.6 }]} onPress={handleSave} disabled={saving}>
              <Text style={styles.saveButtonText}>{saving ? 'Saving...' : 'Save Changes'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  scrollView: { flex: 1 },
  content: { padding: 16, gap: 16 },
  inputGroup: {},
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8, color: colors.darkGray },
  input: { backgroundColor: colors.primary, padding: 12, borderRadius: 8, color: colors.darkGray },
  inputError: { borderWidth: 1, borderColor: colors.danger },
  textArea: { backgroundColor: colors.primary, padding: 12, borderRadius: 8, color: colors.darkGray, minHeight: 120 },
  pickerContainer: { backgroundColor: colors.primary, borderRadius: 8 },
  picker: { height: 44 },
  pickerItem: { fontSize: 16, color: colors.darkGray },
  priceTypeContainer: { flexDirection: 'row', gap: 8 },
  priceTypeButton: { backgroundColor: colors.primary, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8 },
  priceTypeButtonActive: { backgroundColor: '#e8f0fe', borderWidth: 1, borderColor: '#c8defe' },
  priceTypeText: { color: colors.darkGray, fontWeight: '600' },
  priceTypeTextActive: { color: colors.accent },
  priceInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, borderRadius: 8, paddingHorizontal: 12 },
  currencySymbol: { color: colors.lightGray, marginRight: 6, fontSize: 16 },
  priceInput: { flex: 1, paddingVertical: 10, color: colors.darkGray },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 },
  saveButton: { backgroundColor: colors.accent, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10 },
  saveButtonText: { color: colors.white, fontWeight: '700' },
  redirectContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  redirectText: { color: colors.darkGray },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 8, color: colors.gray },
  imageButton: { backgroundColor: colors.accent, padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  imageButtonText: { color: colors.white, fontWeight: '600' },
  errorText: { fontSize: 14, color: colors.danger, marginTop: 4 },
});
