import { supabase } from './supabase';
import { ClientVehicle, CreateClientVehicleRequest, ApiResponse } from '../types/models';

class ClientVehicleService {
  async createVehicle(request: CreateClientVehicleRequest): Promise<ApiResponse<ClientVehicle>> {
    try {
      const user = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from('client_vehicles')
        .insert({
          user_id: user.data.user?.id,
          model: request.model,
          year: request.year,
          color: request.color,
          images: request.images || []
        })
        .select(`
          *,
          user:users(*)
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getVehicle(vehicleId: string): Promise<ApiResponse<ClientVehicle>> {
    try {
      const { data, error } = await supabase
        .from('client_vehicles')
        .select(`
          *,
          user:users(*)
        `)
        .eq('id', vehicleId)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getUserVehicles(userId: string): Promise<ApiResponse<ClientVehicle[]>> {
    try {
      const { data, error } = await supabase
        .from('client_vehicles')
        .select(`
          *,
          user:users(*)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async updateVehicle(vehicleId: string, updates: Partial<CreateClientVehicleRequest>): Promise<ApiResponse<ClientVehicle>> {
    try {
      const { data, error } = await supabase
        .from('client_vehicles')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', vehicleId)
        .select(`
          *,
          user:users(*)
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async deleteVehicle(vehicleId: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('client_vehicles')
        .delete()
        .eq('id', vehicleId);

      if (error) throw error;

      return { success: true };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async addVehicleImage(vehicleId: string, imageUrl: string): Promise<ApiResponse<ClientVehicle>> {
    try {
      // First get current images
      const { data: vehicle, error: fetchError } = await supabase
        .from('client_vehicles')
        .select('images')
        .eq('id', vehicleId)
        .single();

      if (fetchError) throw fetchError;

      const currentImages = vehicle.images || [];
      const updatedImages = [...currentImages, imageUrl];

      const { data, error } = await supabase
        .from('client_vehicles')
        .update({ images: updatedImages })
        .eq('id', vehicleId)
        .select(`
          *,
          user:users(*)
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async removeVehicleImage(vehicleId: string, imageUrl: string): Promise<ApiResponse<ClientVehicle>> {
    try {
      // First get current images
      const { data: vehicle, error: fetchError } = await supabase
        .from('client_vehicles')
        .select('images')
        .eq('id', vehicleId)
        .single();

      if (fetchError) throw fetchError;

      const currentImages = vehicle.images || [];
      const updatedImages = currentImages.filter((img: string) => img !== imageUrl);

      const { data, error } = await supabase
        .from('client_vehicles')
        .update({ images: updatedImages })
        .eq('id', vehicleId)
        .select(`
          *,
          user:users(*)
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }
}

export const clientVehicleService = new ClientVehicleService();