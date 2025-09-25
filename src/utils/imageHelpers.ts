import { ImageAsset } from '@/src/types/images';

/**
 * Generate a unique filename with timestamp
 */
export const generateUniqueFileName = (originalName: string): string => {
  const timestamp = Date.now();
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  const extension = originalName.split('.').pop()?.toLowerCase() || 'jpg';
  return `${timestamp}-${randomSuffix}.${extension}`;
};

/**
 * Get file extension from filename or URI
 */
export const getFileExtension = (fileNameOrUri: string): string => {
  const parts = fileNameOrUri.split('.');
  return parts[parts.length - 1]?.toLowerCase() || 'jpg';
};

/**
 * Get MIME type from file extension
 */
export const getMimeType = (extension: string): string => {
  const mimeTypes: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    gif: 'image/gif',
    bmp: 'image/bmp',
    svg: 'image/svg+xml',
  };
  return mimeTypes[extension.toLowerCase()] || 'image/jpeg';
};

/**
 * Validate file type against allowed types
 */
export const isValidFileType = (fileName: string, allowedTypes: string[]): boolean => {
  const extension = getFileExtension(fileName);
  return allowedTypes.includes(extension);
};

/**
 * Format file size in human readable format
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Validate image file size
 */
export const isValidFileSize = (fileSize: number, maxSizeMB: number = 5): boolean => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return fileSize <= maxSizeBytes;
};

/**
 * Create file path with optional folder structure
 */
export const createFilePath = (fileName: string, path?: string): string => {
  if (!path) return fileName;
  
  // Ensure path doesn't start or end with slashes
  const cleanPath = path.replace(/^\/+|\/+$/g, '');
  return cleanPath ? `${cleanPath}/${fileName}` : fileName;
};

/**
 * Extract public URL from Supabase storage response
 */
export const getPublicUrlFromPath = (bucket: string, path: string, supabaseUrl: string): string => {
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;
};

/**
 * Validate ImageAsset object
 */
export const validateImageAsset = (asset: ImageAsset): { valid: boolean; error?: string } => {
  if (!asset.uri) {
    return { valid: false, error: 'Image URI is required' };
  }

  if (asset.fileSize && !isValidFileSize(asset.fileSize)) {
    return { valid: false, error: 'File size exceeds 5MB limit' };
  }

  return { valid: true };
};

/**
 * Convert URI to File object for web
 */
export const uriToFile = async (uri: string, fileName: string): Promise<File | null> => {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    return new File([blob], fileName, { type: blob.type });
  } catch (error) {
    console.error('Error converting URI to File:', error);
    return null;
  }
};

/**
 * Default image upload options
 */
export const DEFAULT_IMAGE_OPTIONS = {
  quality: 0.8,
  maxWidth: 1920,
  maxHeight: 1920,
  allowedTypes: ['jpg', 'jpeg', 'png', 'webp'],
};

/**
 * Common bucket names for the application
 */
export const BUCKET_NAMES = {
  LISTINGS: 'listings',
  PROFILES: 'profiles',
  AVATARS: 'avatars',
  DOCUMENTS: 'documents',
  TEMP: 'temp',
} as const;

/**
 * Get optimized image URL with transformations (if Supabase supports it)
 */
export const getOptimizedImageUrl = (
  publicUrl: string, 
  options?: { width?: number; height?: number; quality?: number }
): string => {
  // For now, return the original URL
  // This can be extended if Supabase adds image transformation features
  // or you integrate with a service like Cloudinary
  return publicUrl;
};