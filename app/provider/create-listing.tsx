import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Platform,
  Alert,
  KeyboardAvoidingView,
  Image,
  Modal,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import type { Category } from '@/src/types/models';
import * as ImagePicker from 'expo-image-picker';
import { ImageUploadService } from '@/src/services/imageUploadService';
import type { ImageAsset } from '@/src/types/images';
import { supabase } from '@/src/services/supabase';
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

export default function CreateListingScreen() {
  const router = useRouter();
  const { user, userRole, loading: authLoading } = useAuth();
  const isProvider = userRole === 'provider';
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  type PriceType = 'fixed' | 'negotiable' | 'quote';
  type FormData = {
    title: string;
    description: string;
    price?: number;
    priceType: PriceType;
    categoryId: string;
    location: string;
  };
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    price: undefined,
    priceType: 'fixed',
    categoryId: '',
    location: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Redirect non-providers after auth resolves
  useEffect(() => {
    if (!authLoading && !isProvider) {
      router.replace('/(tabs)' as any);
    }
  }, [authLoading, isProvider]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase.from('categories').select('*').order('name');
      if (!error) setCategories((data || []) as Category[]);
    } catch (error) {
      console.error('Error fetching categories:', error);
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
      setUploadError(null);
      const uploader = ImageUploadService.getInstance();
      const uploaded: string[] = [];
      const assets = (result.assets || []).map(a => ({ uri: a.uri, fileName: a.fileName, fileSize: a.fileSize } as ImageAsset));
      for (const asset of assets) {
        const res = await uploader.uploadImage(asset, { bucket: 'listings', path: user?.id || 'temp' });
        if (res.success && res.data) {
          uploaded.push(res.data.publicUrl);
        } else if (res.error?.message) {
          // keep last error to show
          setUploadError(res.error.message);
        }
      }
      setImages(prev => [...prev, ...uploaded]);
      if (uploaded.length === 0) {
        Alert.alert(
          'Upload failed',
          'We could not upload your images. Please ensure the Supabase Storage bucket "listings" exists and you are online.'
        );
      }
    } catch (e) {
      console.error('Image pick/upload failed', e);
      Alert.alert('Error', 'Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const openPreview = (uri: string) => {
    setPreviewUri(uri);
    setPreviewVisible(true);
  };

  const closePreview = () => {
    setPreviewVisible(false);
    setPreviewUri(null);
  };

  const removeImage = (uri: string) => {
    setImages(prev => prev.filter(u => u !== uri));
    if (previewUri === uri) closePreview();
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }

    if (!formData.categoryId) {
      newErrors.categoryId = 'Category is required';
    }

    if (formData.priceType === 'fixed' && (!formData.price || formData.price <= 0)) {
      newErrors.price = 'Price is required for fixed pricing';
    }

    if (formData.price && formData.price < 0) {
      newErrors.price = 'Price cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    if (!user?.id) {
      Alert.alert('Error', 'User not authenticated');
      return;
    }

    if (uploading) {
      Alert.alert('Uploading images', 'Please wait for image uploads to finish.');
      return;
    }

    if (images.length === 0) {
      const proceed = await new Promise<boolean>((resolve) => {
        Alert.alert(
          'No images added',
          'Create listing without images?',
          [
            { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
            { text: 'Continue', style: 'default', onPress: () => resolve(true) },
          ]
        );
      });
      if (!proceed) return;
    }

    setLoading(true);
    try {
      // Map formData to DB shape
      const payload: any = {
        provider_id: user.id,
        category_id: formData.categoryId,
        title: formData.title,
        description: formData.description,
        price: formData.price,
        price_type: formData.priceType,
        location: formData.location,
        status: 'pending',
        views: 0,
        contacts: 0,
      };
      const { data, error } = await supabase
        .from('listings')
        .insert({ ...payload, images })
        .select('*')
        .single();

      if (!error && data) {
        Alert.alert(
          'Success!',
          'Your listing has been created successfully.',
          [
            {
              text: 'View Listings',
              onPress: () => {
                router.replace('/(tabs)/listings' as any);
              }
            },
            {
              text: 'Create Another',
              onPress: () => {
                // Reset form
                setFormData({
                  title: '',
                  description: '',
                  price: undefined,
                  priceType: 'fixed',
                  categoryId: '',
                  location: '',
                });
                setErrors({});
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', error?.message || 'Failed to create listing');
      }
    } catch (error) {
      console.error('Error creating listing:', error);
      Alert.alert('Error', 'Failed to create listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isProvider) {
    return (
      <View style={styles.redirectContainer}>
        <Text style={styles.redirectText}>Provider access only</Text>
      </View>
    );
  }

  if (authLoading) return null;

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <HeaderWithBack 
        title="Create Listing" 
        onBack={() => router.back()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        <View style={styles.content}>
          {/* Images */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Images</Text>
            <View style={styles.thumbGrid}>
              {images.map((uri) => (
                <View key={uri} style={styles.thumbWrap}>
                  <TouchableOpacity onPress={() => openPreview(uri)} activeOpacity={0.8}>
                    <Image source={{ uri }} style={styles.thumb} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.removeBadge} onPress={() => removeImage(uri)}>
                    <Text style={styles.removeBadgeText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
            {uploadError ? <Text style={styles.uploadError}>{uploadError}</Text> : null}
            <TouchableOpacity style={[styles.imageButton, uploading && { opacity: 0.6 }]} disabled={uploading} onPress={handlePickImages}>
              <Text style={styles.imageButtonText}>{uploading ? 'Uploading...' : '+ Add Images'}</Text>
            </TouchableOpacity>
          </View>

          {/* Image Preview Modal */}
          <Modal visible={previewVisible} transparent animationType="fade" onRequestClose={closePreview}>
            <View style={styles.previewBackdrop}>
              <View style={styles.previewCard}>
                {previewUri ? (
                  <Image source={{ uri: previewUri }} style={styles.previewImage} resizeMode="contain" />
                ) : null}
                <View style={styles.previewActions}>
                  {previewUri ? (
                    <TouchableOpacity style={styles.previewDelete} onPress={() => removeImage(previewUri)}>
                      <Text style={styles.previewDeleteText}>Remove</Text>
                    </TouchableOpacity>
                  ) : null}
                  <TouchableOpacity style={styles.previewClose} onPress={closePreview}>
                    <Text style={styles.previewCloseText}>Close</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
          {/* Title */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Title *</Text>
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              value={formData.title}
              onChangeText={(text) => {
                setFormData(prev => ({ ...prev, title: text }));
                if (errors.title) {
                  setErrors(prev => ({ ...prev, title: '' }));
                }
              }}
              placeholder="e.g., Professional Oil Change Service"
              placeholderTextColor={colors.lightGray}
              maxLength={100}
            />
            {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
            <Text style={styles.helperText}>{formData.title.length}/100 characters</Text>
          </View>

          {/* Category */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Category *</Text>
            <View style={[styles.pickerContainer, errors.categoryId && styles.inputError]}>
              <Picker
                selectedValue={formData.categoryId}
                onValueChange={(value) => {
                  setFormData(prev => ({ ...prev, categoryId: value as string }));
                  if (errors.categoryId) {
                    setErrors(prev => ({ ...prev, categoryId: '' }));
                  }
                }}
                style={styles.picker}
                itemStyle={styles.pickerItem}
                dropdownIconColor={colors.darkGray}
              >
                <Picker.Item label="Select a category..." value="" color={colors.gray} />
                {categories.map((category) => (
                  <Picker.Item
                    key={category.id}
                    label={`${category.name}`}
                    value={category.id}
                    color={colors.darkGray}
                  />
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
                if (errors.description) {
                  setErrors(prev => ({ ...prev, description: '' }));
                }
              }}
              placeholder="Describe your service or product in detail..."
              placeholderTextColor={colors.lightGray}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              maxLength={1000}
            />
            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
            <Text style={styles.helperText}>{formData.description.length}/1000 characters</Text>
          </View>

          {/* Pricing Type */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Pricing Type *</Text>
            <View style={styles.priceTypeContainer}>
              {(['fixed', 'negotiable', 'quote'] as const).map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.priceTypeButton,
                    formData.priceType === type && styles.priceTypeButtonActive
                  ]}
                  onPress={() => setFormData(prev => ({ ...prev, priceType: type }))}
                >
                  <Text style={[
                    styles.priceTypeText,
                    formData.priceType === type && styles.priceTypeTextActive
                  ]}>
                    {type === 'fixed' ? 'Fixed Price' : 
                     type === 'negotiable' ? 'Negotiable' : 'Get Quote'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Price */}
          {formData.priceType !== 'quote' && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Price {formData.priceType === 'fixed' ? '*' : '(optional)'}
              </Text>
              <View style={styles.priceInputContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={[styles.priceInput, errors.price && styles.inputError]}
                  value={formData.price?.toString() || ''}
                  onChangeText={(text) => {
                    const numericValue = text.replace(/[^0-9.]/g, '');
                    setFormData(prev => ({ 
                      ...prev, 
                      price: numericValue ? parseFloat(numericValue) : undefined 
                    }));
                    if (errors.price) {
                      setErrors(prev => ({ ...prev, price: '' }));
                    }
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
              placeholder="e.g., Downtown, Mobile Service"
              placeholderTextColor={colors.lightGray}
              maxLength={100}
            />
            <Text style={styles.helperText}>Where will you provide this service?</Text>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? 'Creating...' : 'Create Listing'}
            </Text>
          </TouchableOpacity>

          {/* Additional Info */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>📝 Tips for a great listing:</Text>
            <Text style={styles.infoText}>• Use a clear, descriptive title</Text>
            <Text style={styles.infoText}>• Provide detailed service description</Text>
            <Text style={styles.infoText}>• Set competitive pricing</Text>
            <Text style={styles.infoText}>• Respond quickly to inquiries</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  redirectContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  redirectText: {
    fontSize: 18,
    color: colors.gray,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.darkGray,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  inputError: {
    borderColor: colors.danger,
  },
  textArea: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.darkGray,
    borderWidth: 1,
    borderColor: colors.lightGray,
    height: 120,
  },
  pickerContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  picker: {
    height: 50,
    color: colors.darkGray,
  },
  pickerItem: {
    fontSize: 16,
    color: colors.darkGray,
  },
  priceTypeContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priceTypeButton: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  priceTypeButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  priceTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
  },
  priceTypeTextActive: {
    color: colors.white,
  },
  priceInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  currencySymbol: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.darkGray,
    marginLeft: 16,
  },
  priceInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: colors.darkGray,
  },
  errorText: {
    fontSize: 14,
    color: colors.danger,
    marginTop: 4,
  },
  helperText: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
  },
  imageButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  imageButtonText: {
    color: colors.white,
    fontWeight: '700',
  },
  thumbGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  thumbWrap: {
    width: 72,
    height: 72,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: colors.lightGray,
    marginRight: 8,
    marginBottom: 8,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  removeBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeBadgeText: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '700',
  },
  previewBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  previewCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
  },
  previewImage: {
    width: '100%',
    height: 320,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  previewActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 12,
    alignSelf: 'stretch',
  },
  previewDelete: {
    backgroundColor: colors.danger,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  previewDeleteText: {
    color: '#fff',
    fontWeight: '700',
  },
  previewClose: {
    backgroundColor: colors.gray,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  previewCloseText: {
    color: '#fff',
    fontWeight: '700',
  },
  submitButton: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  uploadError: {
    color: colors.danger,
    marginTop: 6,
  },
  submitButtonDisabled: {
    backgroundColor: colors.lightGray,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 4,
    lineHeight: 20,
  },
});
