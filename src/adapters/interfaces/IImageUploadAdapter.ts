export interface ImageFile {
  uri: string;
  fileName?: string;
  type?: string;
  fileSize?: number;
}

export interface UploadOptions {
  bucket: string;
  path?: string;
  allowedTypes?: string[];
  maxSizeBytes?: number;
  quality?: number;
}

export interface UploadResult {
  success: boolean;
  url?: string;
  path?: string;
  error?: {
    message: string;
    code?: string;
  };
}

export interface BatchUploadResult {
  success: boolean;
  results: UploadResult[];
  successCount: number;
  errorCount: number;
}

export interface IImageUploadAdapter {
  /**
   * Upload a single image file
   */
  uploadImage(file: ImageFile, options: UploadOptions): Promise<UploadResult>;

  /**
   * Upload multiple image files
   */
  uploadImages(files: ImageFile[], options: UploadOptions): Promise<BatchUploadResult>;

  /**
   * Delete an image from storage
   */
  deleteImage(path: string, bucket: string): Promise<boolean>;

  /**
   * Delete multiple images from storage
   */
  deleteImages(paths: string[], bucket: string): Promise<{ success: boolean; deletedCount: number }>;

  /**
   * Get public URL for an image
   */
  getImageUrl(path: string, bucket: string): Promise<string>;

  /**
   * Check if the adapter supports the current platform
   */
  isSupported(): boolean;

  /**
   * Validate file before upload
   */
  validateFile(file: ImageFile, options: UploadOptions): Promise<{ valid: boolean; error?: string }>;
}