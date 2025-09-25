import { ApiResponse } from '@/src/types/models';

export class ValidationService {
  validateProviderProfile(data: Partial<{ business_name: string; phone_number?: string; address?: string; city?: string; description?: string }>): ApiResponse<{ valid: boolean; errors: string[]; warnings: string[] }> {
    const errors: string[] = [];
    const warnings: string[] = [];
    if (!data.business_name || data.business_name.trim().length < 2) errors.push('Business name is required');
    if (data.phone_number && !/^\+?[\d\s\-\(\)]+$/.test(data.phone_number)) warnings.push('Phone number format looks unusual');
    if (data.description && data.description.length > 500) warnings.push('Description is long; consider shortening');
    return { success: true, data: { valid: errors.length === 0, errors, warnings } };
  }

  validateListing(data: Partial<{ title: string; description?: string; price?: number; price_type?: string; images?: string[] }>): ApiResponse<{ valid: boolean; errors: string[]; warnings: string[] }> {
    const errors: string[] = [];
    const warnings: string[] = [];
    if (!data.title || data.title.trim().length < 4) errors.push('Title is required and should be 4+ chars');
    if (data.description && data.description.length < 20) warnings.push('Add more details to improve discovery');
    if (typeof data.price !== 'undefined' && data.price! < 0) errors.push('Price cannot be negative');
    if (data.images && data.images.length === 0) warnings.push('Add at least one image to increase engagement');
    return { success: true, data: { valid: errors.length === 0, errors, warnings } };
  }

  validateUpload(filename: string, sizeBytes: number): ApiResponse<{ valid: boolean; errors: string[]; warnings: string[] }> {
    const errors: string[] = [];
    const warnings: string[] = [];
    const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
    const lower = filename.toLowerCase();
    const okExt = allowed.some(ext => lower.endsWith(ext));
    if (!okExt) errors.push('Unsupported file type');
    if (sizeBytes > 8 * 1024 * 1024) warnings.push('Large file; consider compressing');
    return { success: true, data: { valid: errors.length === 0, errors, warnings } };
  }
}

export const validationService = new ValidationService();

