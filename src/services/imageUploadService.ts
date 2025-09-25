import { supabase } from '@/src/services/supabase';
import { 
  ImageUploadOptions, 
  ImageUploadResult, 
  BatchImageUploadResult, 
  ImageAsset,
  ImageDeleteResult 
} from '@/src/types/images';
import {
  generateUniqueFileName,
  getFileExtension,
  getMimeType,
  isValidFileType,
  isValidFileSize,
  createFilePath,
  validateImageAsset,
  DEFAULT_IMAGE_OPTIONS,
  uriToFile
} from '@/src/utils/imageHelpers';
import { Platform } from 'react-native';

export class ImageUploadService {
  private static instance: ImageUploadService;

  static getInstance(): ImageUploadService {
    if (!ImageUploadService.instance) {
      ImageUploadService.instance = new ImageUploadService();
    }
    return ImageUploadService.instance;
  }

  /**
   * Upload a single image to Supabase Storage
   */
  async uploadImage(
    imageAsset: ImageAsset, 
    options: ImageUploadOptions
  ): Promise<ImageUploadResult> {
    try {
      // Validate the image asset
      const validation = validateImageAsset(imageAsset);
      if (!validation.valid) {
        return {
          success: false,
          error: { message: validation.error || 'Invalid image asset' }
        };
      }

      // Merge with default options
      const uploadOptions = { ...DEFAULT_IMAGE_OPTIONS, ...options };

      // Generate unique filename
      const originalFileName = imageAsset.fileName || 'image.jpg';
      const uniqueFileName = generateUniqueFileName(originalFileName);
      
      // Validate file type
      if (uploadOptions.allowedTypes && !isValidFileType(uniqueFileName, uploadOptions.allowedTypes)) {
        return {
          success: false,
          error: { 
            message: `File type not allowed. Allowed types: ${uploadOptions.allowedTypes.join(', ')}` 
          }
        };
      }

      // Validate file size
      if (imageAsset.fileSize && !isValidFileSize(imageAsset.fileSize)) {
        return {
          success: false,
          error: { message: 'File size exceeds 5MB limit' }
        };
      }

      // Create file path
      const filePath = createFilePath(uniqueFileName, options.path);

      // Prepare file for upload
      let fileToUpload: File | ArrayBuffer;
      let contentType = imageAsset.type || getMimeType(getFileExtension(uniqueFileName));

      if (Platform.OS === 'web') {
        // Web platform: convert URI to File
        const file = await uriToFile(imageAsset.uri, uniqueFileName);
        if (!file) {
          return {
            success: false,
            error: { message: 'Failed to process image file' }
          };
        }
        fileToUpload = file;
        contentType = file.type;
      } else {
        // React Native: use fetch to get ArrayBuffer
        const response = await fetch(imageAsset.uri);
        fileToUpload = await response.arrayBuffer();
      }

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(options.bucket)
        .upload(filePath, fileToUpload, {
          contentType,
          upsert: false, // Set to true if you want to overwrite existing files
          cacheControl: '3600' // Cache for 1 hour
        });

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.message }
        };
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from(options.bucket)
        .getPublicUrl(data.path);

      return {
        success: true,
        data: {
          publicUrl: urlData.publicUrl,
          path: data.path,
          fileName: uniqueFileName,
          size: imageAsset.fileSize || 0,
          type: contentType
        }
      };

    } catch (error: any) {
      return {
        success: false,
        error: { 
          message: error.message || 'Failed to upload image',
          code: error.code
        }
      };
    }
  }

  /**
   * Upload multiple images to Supabase Storage
   */
  async uploadImages(
    imageAssets: ImageAsset[], 
    options: ImageUploadOptions
  ): Promise<BatchImageUploadResult> {
    try {
      const successful: ImageUploadResult['data'][] = [];
      const failed: Array<{ fileName: string; error: string }> = [];

      // Upload images concurrently with a limit to avoid overwhelming the server
      const BATCH_SIZE = 5;
      for (let i = 0; i < imageAssets.length; i += BATCH_SIZE) {
        const batch = imageAssets.slice(i, i + BATCH_SIZE);
        
        const uploadPromises = batch.map(async (asset, index) => {
          const result = await this.uploadImage(asset, options);
          return { result, originalIndex: i + index, asset };
        });

        const batchResults = await Promise.all(uploadPromises);

        for (const { result, originalIndex, asset } of batchResults) {
          if (result.success && result.data) {
            successful.push(result.data);
          } else {
            failed.push({
              fileName: asset.fileName || `image-${originalIndex}`,
              error: result.error?.message || 'Upload failed'
            });
          }
        }
      }

      const publicUrls = successful.map(item => item?.publicUrl).filter(Boolean) as string[];

      return {
        success: true,
        data: {
          successful,
          failed,
          publicUrls
        }
      };

    } catch (error: any) {
      return {
        success: false,
        error: { 
          message: error.message || 'Failed to upload images',
          code: error.code
        }
      };
    }
  }

  /**
   * Delete an image from Supabase Storage
   */
  async deleteImage(bucket: string, path: string): Promise<ImageDeleteResult> {
    try {
      const { error } = await supabase.storage
        .from(bucket)
        .remove([path]);

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.message }
        };
      }

      return { success: true };

    } catch (error: any) {
      return {
        success: false,
        error: { 
          message: error.message || 'Failed to delete image',
          code: error.code
        }
      };
    }
  }

  /**
   * Delete multiple images from Supabase Storage
   */
  async deleteImages(bucket: string, paths: string[]): Promise<ImageDeleteResult> {
    try {
      const { error } = await supabase.storage
        .from(bucket)
        .remove(paths);

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.message }
        };
      }

      return { success: true };

    } catch (error: any) {
      return {
        success: false,
        error: { 
          message: error.message || 'Failed to delete images',
          code: error.code
        }
      };
    }
  }

  /**
   * Get public URL for an existing file
   */
  getPublicUrl(bucket: string, path: string): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  }

  /**
   * Check if a file exists in storage
   */
  async fileExists(bucket: string, path: string): Promise<boolean> {
    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .list(path.split('/').slice(0, -1).join('/'), {
          limit: 1000,
          search: path.split('/').pop()
        });

      if (error) return false;
      return data.length > 0;
    } catch {
      return false;
    }
  }

  /**
   * Create a storage bucket if it doesn't exist
   */
  async createBucketIfNotExists(bucketName: string, isPublic: boolean = true): Promise<boolean> {
    try {
      // Check if bucket exists
      const { data: buckets, error: listError } = await supabase.storage.listBuckets();
      
      if (listError) {
        console.error('Error listing buckets:', listError);
        return false;
      }

      const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
      
      if (!bucketExists) {
        const { error: createError } = await supabase.storage.createBucket(bucketName, {
          public: isPublic,
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
          fileSizeLimit: 5242880 // 5MB
        });

        if (createError) {
          console.error('Error creating bucket:', createError);
          return false;
        }
      }

      return true;
    } catch (error) {
      console.error('Error in createBucketIfNotExists:', error);
      return false;
    }
  }
}

// Export a singleton instance
export const imageUploadService = ImageUploadService.getInstance();
