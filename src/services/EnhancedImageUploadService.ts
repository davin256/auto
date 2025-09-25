import { IImageUploadAdapter, ImageFile, UploadOptions, UploadResult, BatchUploadResult } from '../adapters/interfaces/IImageUploadAdapter';
import { ApiResponse } from '@/src/types/models';
/**
 * Platform-agnostic Image Upload Service using dependency injection
 * This service can work with any UI framework by injecting the appropriate adapter
 */
export class EnhancedImageUploadService {
  private adapter: IImageUploadAdapter;
  
  constructor(adapter: IImageUploadAdapter) {
    this.adapter = adapter;
    
    if (!this.adapter.isSupported()) {
      console.warn('ImageUploadService: Current adapter is not supported on this platform');
    }
  }

  /**
   * Upload a single image
   */
  async uploadImage(
    file: ImageFile, 
    options: UploadOptions
  ): Promise<ApiResponse<{ url: string; path: string }>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Image upload not supported on current platform'
        };
      }

      const result = await this.adapter.uploadImage(file, options);
      
      if (!result.success || !result.url || !result.path) {
        return {
          success: false,
          error: result.error?.message || 'Upload failed'
        };
      }

      return {
        success: true,
        data: {
          url: result.url,
          path: result.path
        },
        message: 'Image uploaded successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Upload failed: ${error.message}`
      };
    }
  }

  /**
   * Upload multiple images
   */
  async uploadImages(
    files: ImageFile[], 
    options: UploadOptions
  ): Promise<ApiResponse<{ 
    results: Array<{ url?: string; path?: string; error?: string }>;
    successCount: number;
    errorCount: number;
  }>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Image upload not supported on current platform'
        };
      }

      const result = await this.adapter.uploadImages(files, options);
      
      const processedResults = result.results.map(r => ({
        url: r.url,
        path: r.path,
        error: r.error?.message
      }));

      return {
        success: result.success,
        data: {
          results: processedResults,
          successCount: result.successCount,
          errorCount: result.errorCount
        },
        message: `Uploaded ${result.successCount}/${files.length} images successfully`
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Batch upload failed: ${error.message}`
      };
    }
  }

  /**
   * Delete an image
   */
  async deleteImage(path: string, bucket: string): Promise<ApiResponse<void>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Image operations not supported on current platform'
        };
      }

      const success = await this.adapter.deleteImage(path, bucket);
      
      return {
        success,
        message: success ? 'Image deleted successfully' : 'Failed to delete image'
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Delete failed: ${error.message}`
      };
    }
  }

  /**
   * Delete multiple images
   */
  async deleteImages(paths: string[], bucket: string): Promise<ApiResponse<{ deletedCount: number }>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Image operations not supported on current platform'
        };
      }

      const result = await this.adapter.deleteImages(paths, bucket);
      
      return {
        success: result.success,
        data: { deletedCount: result.deletedCount },
        message: `Deleted ${result.deletedCount}/${paths.length} images`
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Batch delete failed: ${error.message}`
      };
    }
  }

  /**
   * Get public URL for an image
   */
  async getImageUrl(path: string, bucket: string): Promise<ApiResponse<{ url: string }>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Image operations not supported on current platform'
        };
      }

      const url = await this.adapter.getImageUrl(path, bucket);
      
      return {
        success: true,
        data: { url }
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to get image URL: ${error.message}`
      };
    }
  }

  /**
   * Validate file before upload
   */
  async validateFile(file: ImageFile, options: UploadOptions): Promise<ApiResponse<void>> {
    try {
      if (!this.adapter.isSupported()) {
        return {
          success: false,
          error: 'Image validation not supported on current platform'
        };
      }

      const result = await this.adapter.validateFile(file, options);
      
      return {
        success: result.valid,
        error: result.error,
        message: result.valid ? 'File is valid' : result.error
      };
    } catch (error) {
      return {
        success: false,
        error: `Validation failed: ${error.message}`
      };
    }
  }

  /**
   * Check if image upload is supported on current platform
   */
  isSupported(): boolean {
    return this.adapter.isSupported();
  }

  /**
   * Get the current adapter (for debugging/testing purposes)
   */
  getAdapter(): IImageUploadAdapter {
    return this.adapter;
  }

  /**
   * Switch to a different adapter (useful for testing or platform changes)
   */
  switchAdapter(newAdapter: IImageUploadAdapter): void {
    this.adapter = newAdapter;
  }
}
