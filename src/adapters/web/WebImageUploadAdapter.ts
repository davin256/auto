import { 
  IImageUploadAdapter, 
  ImageFile, 
  UploadOptions, 
  UploadResult, 
  BatchUploadResult 
} from '../interfaces/IImageUploadAdapter';
import { supabase } from '@/src/services/supabase';

export class WebImageUploadAdapter implements IImageUploadAdapter {
  isSupported(): boolean {
    return typeof window !== 'undefined' && typeof File !== 'undefined';
  }

  async validateFile(file: ImageFile, options: UploadOptions): Promise<{ valid: boolean; error?: string }> {
    // Check file size
    if (file.fileSize && options.maxSizeBytes && file.fileSize > options.maxSizeBytes) {
      return {
        valid: false,
        error: `File size ${file.fileSize} exceeds maximum allowed size ${options.maxSizeBytes} bytes`
      };
    }

    // Check file type
    if (options.allowedTypes && file.type) {
      const isAllowed = options.allowedTypes.some(type => 
        file.type!.includes(type) || file.fileName?.endsWith(type)
      );
      if (!isAllowed) {
        return {
          valid: false,
          error: `File type not allowed. Allowed types: ${options.allowedTypes.join(', ')}`
        };
      }
    }

    return { valid: true };
  }

  async uploadImage(file: ImageFile, options: UploadOptions): Promise<UploadResult> {
    try {
      // Validate file
      const validation = await this.validateFile(file, options);
      if (!validation.valid) {
        return {
          success: false,
          error: { message: validation.error || 'File validation failed' }
        };
      }

      // Convert URI to File object for web
      const fileObject = await this.uriToFile(file.uri, file.fileName || 'image.jpg');
      if (!fileObject) {
        return {
          success: false,
          error: { message: 'Failed to process image file' }
        };
      }

      // Generate unique filename
      const fileName = this.generateUniqueFileName(fileObject.name);
      const filePath = options.path ? `${options.path}/${fileName}` : fileName;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(options.bucket)
        .upload(filePath, fileObject, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        return {
          success: false,
          error: { message: error.message, code: error.message }
        };
      }

      // Get public URL
      const url = await this.getImageUrl(data.path, options.bucket);

      return {
        success: true,
        url,
        path: data.path
      };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error during upload';
      return {
        success: false,
        error: { message }
      };
    }
  }

  async uploadImages(files: ImageFile[], options: UploadOptions): Promise<BatchUploadResult> {
    const results: UploadResult[] = [];
    let successCount = 0;
    let errorCount = 0;

    // Process uploads in parallel with concurrency limit
    const concurrency = 3;
    const chunks = this.chunkArray(files, concurrency);

    for (const chunk of chunks) {
      const promises = chunk.map(file => this.uploadImage(file, options));
      const chunkResults = await Promise.all(promises);
      
      chunkResults.forEach(result => {
        results.push(result);
        if (result.success) {
          successCount++;
        } else {
          errorCount++;
        }
      });
    }

    return {
      success: errorCount === 0,
      results,
      successCount,
      errorCount
    };
  }

  async deleteImage(path: string, bucket: string): Promise<boolean> {
    try {
      const { error } = await supabase.storage
        .from(bucket)
        .remove([path]);

      return !error;
    } catch (error: unknown) {
      console.error('Failed to delete image:', error);
      return false;
    }
  }

  async deleteImages(paths: string[], bucket: string): Promise<{ success: boolean; deletedCount: number }> {
    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .remove(paths);

      if (error) {
        return { success: false, deletedCount: 0 };
      }

      return {
        success: true,
        deletedCount: data?.length || 0
      };
    } catch (error: unknown) {
      console.error('Failed to delete images:', error);
      return { success: false, deletedCount: 0 };
    }
  }

  async getImageUrl(path: string, bucket: string): Promise<string> {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);

    return data.publicUrl;
  }

  // Private helper methods
  private async uriToFile(uri: string, fileName: string): Promise<File | null> {
    try {
      if (uri.startsWith('data:')) {
        // Data URI
        const response = await fetch(uri);
        const blob = await response.blob();
        return new File([blob], fileName, { type: blob.type });
      } else if (uri.startsWith('blob:')) {
        // Blob URI
        const response = await fetch(uri);
        const blob = await response.blob();
        return new File([blob], fileName, { type: blob.type });
      } else if (uri.startsWith('http')) {
        // HTTP URL
        const response = await fetch(uri);
        const blob = await response.blob();
        return new File([blob], fileName, { type: blob.type });
      } else {
        // Assume it's a File input
        return null;
      }
    } catch (error) {
      console.error('Failed to convert URI to File:', error);
      return null;
    }
  }

  private generateUniqueFileName(originalName: string): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    const extension = originalName.split('.').pop();
    const nameWithoutExt = originalName.replace(`.${extension}`, '');
    return `${nameWithoutExt}-${timestamp}-${random}.${extension}`;
  }

  private chunkArray<T>(array: T[], chunkSize: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  }
}
