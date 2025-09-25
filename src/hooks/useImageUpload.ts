import { useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { imageUploadService } from '@/src/services/imageUploadService';
import { ImageUploadOptions, ImageAsset, ImageUploadResult } from '@/src/types/images';
import { BUCKET_NAMES } from '@/src/utils/imageHelpers';

interface UseImageUploadReturn {
  uploading: boolean;
  uploadProgress: number;
  uploadedUrls: string[];
  uploadImage: (options: ImageUploadOptions) => Promise<ImageUploadResult>;
  uploadMultipleImages: (options: ImageUploadOptions) => Promise<string[]>;
  pickAndUploadImage: (options: ImageUploadOptions) => Promise<string | null>;
  pickAndUploadMultiple: (options: ImageUploadOptions) => Promise<string[]>;
  deleteImage: (bucket: string, path: string) => Promise<boolean>;
  clearUploadedUrls: () => void;
}

export const useImageUpload = (): UseImageUploadReturn => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);

  const uploadImage = async (options: ImageUploadOptions): Promise<ImageUploadResult> => {
    // This requires an ImageAsset to be passed - use pickAndUploadImage for full flow
    throw new Error('Use pickAndUploadImage for complete flow, or call imageUploadService.uploadImage directly with ImageAsset');
  };

  const uploadMultipleImages = async (options: ImageUploadOptions): Promise<string[]> => {
    // This requires ImageAsset[] to be passed - use pickAndUploadMultiple for full flow
    throw new Error('Use pickAndUploadMultiple for complete flow, or call imageUploadService.uploadImages directly with ImageAsset[]');
  };

  const pickAndUploadImage = async (options: ImageUploadOptions): Promise<string | null> => {
    try {
      setUploading(true);
      setUploadProgress(0);

      // Request permissions
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Please grant permission to access your photo library.');
        return null;
      }

      // Pick image
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: options.quality ? [4, 3] : undefined,
        quality: options.quality || 0.8,
        allowsMultipleSelection: false,
      });

      if (result.canceled || !result.assets?.[0]) {
        return null;
      }

      const asset = result.assets[0];
      setUploadProgress(50);

      // Convert to ImageAsset
      const imageAsset: ImageAsset = {
        uri: asset.uri,
        type: asset.type || 'image/jpeg',
        fileName: asset.fileName || `image-${Date.now()}.jpg`,
        fileSize: asset.fileSize,
      };

      // Upload image
      const uploadResult = await imageUploadService.uploadImage(imageAsset, options);
      
      if (uploadResult.success && uploadResult.data) {
        setUploadProgress(100);
        const publicUrl = uploadResult.data.publicUrl;
        setUploadedUrls(prev => [...prev, publicUrl]);
        return publicUrl;
      } else {
        Alert.alert('Upload Failed', uploadResult.error?.message || 'Failed to upload image');
        return null;
      }

    } catch (error: any) {
      Alert.alert('Upload Error', error.message || 'An error occurred while uploading');
      return null;
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const pickAndUploadMultiple = async (options: ImageUploadOptions): Promise<string[]> => {
    try {
      setUploading(true);
      setUploadProgress(0);

      // Request permissions
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Please grant permission to access your photo library.');
        return [];
      }

      // Pick multiple images
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: options.quality || 0.8,
        allowsMultipleSelection: true,
        selectionLimit: 10, // Limit to 10 images
      });

      if (result.canceled || !result.assets) {
        return [];
      }

      setUploadProgress(25);

      // Convert to ImageAsset[]
      const imageAssets: ImageAsset[] = result.assets.map((asset, index) => ({
        uri: asset.uri,
        type: asset.type || 'image/jpeg',
        fileName: asset.fileName || `image-${Date.now()}-${index}.jpg`,
        fileSize: asset.fileSize,
      }));

      setUploadProgress(50);

      // Upload images
      const uploadResult = await imageUploadService.uploadImages(imageAssets, options);
      
      if (uploadResult.success && uploadResult.data) {
        setUploadProgress(100);
        const publicUrls = uploadResult.data.publicUrls;
        setUploadedUrls(prev => [...prev, ...publicUrls]);
        
        // Show summary
        const successful = uploadResult.data.successful.length;
        const failed = uploadResult.data.failed.length;
        
        if (failed > 0) {
          Alert.alert(
            'Upload Complete', 
            `${successful} images uploaded successfully. ${failed} images failed to upload.`
          );
        }
        
        return publicUrls;
      } else {
        Alert.alert('Upload Failed', uploadResult.error?.message || 'Failed to upload images');
        return [];
      }

    } catch (error: any) {
      Alert.alert('Upload Error', error.message || 'An error occurred while uploading');
      return [];
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const deleteImage = async (bucket: string, path: string): Promise<boolean> => {
    try {
      const result = await imageUploadService.deleteImage(bucket, path);
      
      if (result.success) {
        // Remove from uploaded URLs if it exists
        const publicUrl = imageUploadService.getPublicUrl(bucket, path);
        setUploadedUrls(prev => prev.filter(url => url !== publicUrl));
        return true;
      } else {
        Alert.alert('Delete Failed', result.error?.message || 'Failed to delete image');
        return false;
      }
    } catch (error: any) {
      Alert.alert('Delete Error', error.message || 'An error occurred while deleting');
      return false;
    }
  };

  const clearUploadedUrls = () => {
    setUploadedUrls([]);
  };

  return {
    uploading,
    uploadProgress,
    uploadedUrls,
    uploadImage,
    uploadMultipleImages,
    pickAndUploadImage,
    pickAndUploadMultiple,
    deleteImage,
    clearUploadedUrls,
  };
};

// Convenience hooks for specific use cases
export const useProfileImageUpload = () => {
  const imageUpload = useImageUpload();
  
  const uploadProfileImage = (path?: string) => 
    imageUpload.pickAndUploadImage({
      bucket: BUCKET_NAMES.PROFILES,
      path,
      maxWidth: 500,
      maxHeight: 500,
      quality: 0.8,
    });

  return {
    ...imageUpload,
    uploadProfileImage,
  };
};

export const useListingImageUpload = () => {
  const imageUpload = useImageUpload();
  
  const uploadListingImages = (listingId: string) =>
    imageUpload.pickAndUploadMultiple({
      bucket: BUCKET_NAMES.LISTINGS,
      path: listingId,
      maxWidth: 1200,
      maxHeight: 1200,
      quality: 0.9,
    });

  const uploadSingleListingImage = (listingId: string) =>
    imageUpload.pickAndUploadImage({
      bucket: BUCKET_NAMES.LISTINGS,
      path: listingId,
      maxWidth: 1200,
      maxHeight: 1200,
      quality: 0.9,
    });

  return {
    ...imageUpload,
    uploadListingImages,
    uploadSingleListingImage,
  };
};