import { supabase } from './supabase';
import { ProviderService, CreateProviderServiceRequest, ServiceItem, ApiResponse } from '../types/models';

class ProviderServiceService {
  async createProviderService(request: CreateProviderServiceRequest): Promise<ApiResponse<ProviderService>> {
    try {
      const user = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from('provider_services')
        .insert({
          provider_id: user.data.user?.id,
          service_item_id: request.serviceItemId,
          price: request.price,
          is_available: request.isAvailable ?? true
        })
        .select(`
          *,
          provider:users!provider_id(*),
          service_item:service_items(
            *,
            category:service_categories(*)
          )
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getProviderService(serviceId: string): Promise<ApiResponse<ProviderService>> {
    try {
      const { data, error } = await supabase
        .from('provider_services')
        .select(`
          *,
          provider:users!provider_id(*),
          service_item:service_items(
            *,
            category:service_categories(*)
          )
        `)
        .eq('id', serviceId)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getProviderServices(providerId: string): Promise<ApiResponse<ProviderService[]>> {
    try {
      const { data, error } = await supabase
        .from('provider_services')
        .select(`
          *,
          provider:users!provider_id(*),
          service_item:service_items(
            *,
            category:service_categories(*)
          )
        `)
        .eq('provider_id', providerId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getAvailableProviderServices(providerId: string): Promise<ApiResponse<ProviderService[]>> {
    try {
      const { data, error } = await supabase
        .from('provider_services')
        .select(`
          *,
          provider:users!provider_id(*),
          service_item:service_items(
            *,
            category:service_categories(*)
          )
        `)
        .eq('provider_id', providerId)
        .eq('is_available', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async updateProviderService(serviceId: string, updates: Partial<CreateProviderServiceRequest>): Promise<ApiResponse<ProviderService>> {
    try {
      const { data, error } = await supabase
        .from('provider_services')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', serviceId)
        .select(`
          *,
          provider:users!provider_id(*),
          service_item:service_items(
            *,
            category:service_categories(*)
          )
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async toggleServiceAvailability(serviceId: string): Promise<ApiResponse<ProviderService>> {
    try {
      // First get current availability
      const { data: currentService, error: fetchError } = await supabase
        .from('provider_services')
        .select('is_available')
        .eq('id', serviceId)
        .single();

      if (fetchError) throw fetchError;

      const newAvailability = !currentService.is_available;

      const { data, error } = await supabase
        .from('provider_services')
        .update({ is_available: newAvailability })
        .eq('id', serviceId)
        .select(`
          *,
          provider:users!provider_id(*),
          service_item:service_items(
            *,
            category:service_categories(*)
          )
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async deleteProviderService(serviceId: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('provider_services')
        .delete()
        .eq('id', serviceId);

      if (error) throw error;

      return { success: true };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async searchProvidersByService(serviceItemId: string, location?: string): Promise<ApiResponse<ProviderService[]>> {
    try {
      let query = supabase
        .from('provider_services')
        .select(`
          *,
          provider:users!provider_id(
            *,
            provider_profiles(*)
          ),
          service_item:service_items(
            *,
            category:service_categories(*)
          )
        `)
        .eq('service_item_id', serviceItemId)
        .eq('is_available', true);

      // If location is provided, filter by provider location
      if (location) {
        query = query.filter('provider.provider_profiles.city', 'ilike', `%${location}%`);
      }

      const { data, error } = await query.order('price', { ascending: true });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getServicesByCategory(categoryId: string): Promise<ApiResponse<ServiceItem[]>> {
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
}

export const providerServiceService = new ProviderServiceService();