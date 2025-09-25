import { supabase } from './supabase';
import type { ApiResponse } from '@/src/types/models';

export interface UploadOptions {
  bucket: string;
  path: string; // e.g. 'users/123/avatar.jpg'
  contentType?: string;
  upsert?: boolean;
  cacheControl?: string;
}

class FileManagementService {
  async uploadFile(
    file: File | Blob | ArrayBuffer | string,
    options: UploadOptions
  ): Promise<ApiResponse<{ path: string; publicUrl: string }>> {
    try {
      let dataToUpload: File | Blob | ArrayBuffer;
      if (typeof file === 'string') {
        // Assume it's a URI; fetch into ArrayBuffer
        const resp = await fetch(file);
        dataToUpload = await resp.arrayBuffer();
      } else {
        dataToUpload = file;
      }

      const { data, error } = await supabase.storage
        .from(options.bucket)
        .upload(options.path, dataToUpload, {
          contentType: options.contentType,
          upsert: options.upsert ?? false,
          cacheControl: options.cacheControl ?? '3600',
        });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from(options.bucket)
        .getPublicUrl(data.path);

      return { success: true, data: { path: data.path, publicUrl: urlData.publicUrl } };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Upload failed' } };
    }
  }

  async deleteFile(bucket: string, path: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase.storage.from(bucket).remove([path]);
      if (error) throw error;
      return { success: true, data: undefined };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Delete failed' } };
    }
  }

  async listFiles(bucket: string, prefix: string): Promise<ApiResponse<Array<{ name: string; id?: string; updated_at?: string; created_at?: string }>>> {
    try {
      const folder = prefix.endsWith('/') ? prefix.slice(0, -1) : prefix;
      const { data, error } = await supabase.storage.from(bucket).list(folder);
      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'List failed' } };
    }
  }

  getPublicUrl(bucket: string, path: string): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  }

  async moveFile(bucket: string, fromPath: string, toPath: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase.storage.from(bucket).move(fromPath, toPath);
      if (error) throw error;
      return { success: true, data: undefined };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Move failed' } };
    }
  }
}

export const fileManagementService = new FileManagementService();

