import { Category } from '@/src/types/models';
import { ApiResponse } from '@/src/types/models';
export interface ICategoryService {
  // Read operations
  getAllCategories(): Promise<ApiResponse<Category[]>>;
  getCategoryById(categoryId: string): Promise<ApiResponse<Category>>;
  getCategoryWithSamples(categoryId: string): Promise<ApiResponse<Category & { sampleListings: any[] }>>;
}