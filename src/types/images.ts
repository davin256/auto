export interface ImageUploadOptions {
  bucket: string;
  path?: string;
  quality?: number;
  maxWidth?: number;
  maxHeight?: number;
  allowedTypes?: string[];
}

export interface ImageUploadResult {
  success: boolean;
  data?: {
    publicUrl: string;
    path: string;
    fileName: string;
    size: number;
    type: string;
  };
  error?: {
    message: string;
    code?: string;
  };
}

export interface BatchImageUploadResult {
  success: boolean;
  data?: {
    successful: ImageUploadResult['data'][];
    failed: Array<{
      fileName: string;
      error: string;
    }>;
    publicUrls: string[];
  };
  error?: {
    message: string;
    code?: string;
  };
}

export interface ImageAsset {
  uri: string;
  type?: string;
  fileName?: string;
  fileSize?: number;
}

export interface ImageDeleteResult {
  success: boolean;
  error?: {
    message: string;
    code?: string;
  };
}