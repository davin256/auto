import { MediaItem, CreateMediaRequest, ListingMedia } from '@/src/types/enhancedModels';
import { ApiResponse } from '@/src/types/models';

export interface IMediaService {
  // Media upload and management
  uploadMedia(userId: string, request: CreateMediaRequest): Promise<ApiResponse<MediaItem>>;
  uploadMultipleMedia(userId: string, requests: CreateMediaRequest[]): Promise<ApiResponse<MediaItem[]>>;
  
  // Media retrieval
  getMediaById(mediaId: string): Promise<ApiResponse<MediaItem>>;
  getUserMedia(userId: string, type?: 'image' | 'document' | 'video'): Promise<ApiResponse<MediaItem[]>>;
  getListingMedia(listingId: string): Promise<ApiResponse<ListingMedia[]>>;
  
  // Media management
  updateMediaMetadata(mediaId: string, data: {
    description?: string;
    alt_text?: string;
    order?: number;
  }): Promise<ApiResponse<MediaItem>>;
  deleteMedia(mediaId: string): Promise<ApiResponse<void>>;
  
  // Listing media associations
  attachMediaToListing(listingId: string, mediaId: string, type: 'primary' | 'gallery' | 'document', order?: number): Promise<ApiResponse<ListingMedia>>;
  detachMediaFromListing(listingId: string, mediaId: string): Promise<ApiResponse<void>>;
  reorderListingMedia(listingId: string, mediaOrder: Array<{ mediaId: string; order: number }>): Promise<ApiResponse<void>>;
  
  // Media processing
  generateThumbnails(mediaId: string, sizes: Array<{ width: number; height: number }>): Promise<ApiResponse<string[]>>;
  optimizeMedia(mediaId: string, quality?: number): Promise<ApiResponse<MediaItem>>;
  
  // Storage management
  getUserStorageUsage(userId: string): Promise<ApiResponse<{
    totalUsedMB: number;
    allowedMB: number;
    breakdown: Array<{ type: string; sizeMB: number; count: number }>;
  }>>;
  
  // Batch operations
  bulkDeleteMedia(mediaIds: string[]): Promise<ApiResponse<{ success: string[]; failed: string[] }>>;
  moveMediaToFolder(mediaIds: string[], folderId: string): Promise<ApiResponse<void>>;
}