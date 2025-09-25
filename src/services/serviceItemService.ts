import { supabase } from './supabase';
import { ServiceItem, ServiceCategory, ApiResponse } from '../types/models';

class ServiceItemService {
  async getAllServiceCategories(): Promise<ApiResponse<ServiceCategory[]>> {
    try {
      const { data, error } = await supabase
        .from('service_categories')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getServiceCategory(categoryId: string): Promise<ApiResponse<ServiceCategory>> {
    try {
      const { data, error } = await supabase
        .from('service_categories')
        .select('*')
        .eq('id', categoryId)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getAllServiceItems(): Promise<ApiResponse<ServiceItem[]>> {
    try {
      const { data, error } = await supabase
        .from('service_items')
        .select(`
          *,
          category:service_categories(*)
        `)
        .order('name', { ascending: true });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getServiceItem(serviceItemId: string): Promise<ApiResponse<ServiceItem>> {
    try {
      const { data, error } = await supabase
        .from('service_items')
        .select(`
          *,
          category:service_categories(*)
        `)
        .eq('id', serviceItemId)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getServiceItemsByCategory(categoryId: string): Promise<ApiResponse<ServiceItem[]>> {
    try {
      const { data, error } = await supabase
        .from('service_items')
        .select(`
          *,
          category:service_categories(*)
        `)
        .eq('category_id', categoryId)
        .order('name', { ascending: true });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async searchServiceItems(query: string): Promise<ApiResponse<ServiceItem[]>> {
    try {
      const { data, error } = await supabase
        .from('service_items')
        .select(`
          *,
          category:service_categories(*)
        `)
        .or(`name.ilike.%${query}%, description.ilike.%${query}%`)
        .order('name', { ascending: true });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getServiceItemsWithProviderCount(): Promise<ApiResponse<Array<ServiceItem & { provider_count: number }>>> {
    try {
      const { data, error } = await supabase
        .from('service_items')
        .select(`
          *,
          category:service_categories(*),
          provider_count:provider_services(count)
        `)
        .order('name', { ascending: true });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getPopularServiceItems(limit = 10): Promise<ApiResponse<Array<ServiceItem & { provider_count: number }>>> {
    try {
      const { data, error } = await supabase
        .from('service_items')
        .select(`
          *,
          category:service_categories(*),
          provider_count:provider_services(count)
        `)
        .order('provider_count', { ascending: false })
        .limit(limit);

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }
}

export const serviceItemService = new ServiceItemService();