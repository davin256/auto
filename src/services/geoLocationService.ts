import { supabase } from './supabase';
import type { ApiResponse } from '@/src/types/models';
import type { ProviderProfile } from '@/src/types/models';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Distance {
  kilometers: number;
  meters: number;
}

export interface ServiceArea {
  label: string;
  city?: string;
}

class GeoLocationService {
  // Haversine distance between two coordinates
  async calculateDistance(from: Coordinates, to: Coordinates): Promise<ApiResponse<Distance>> {
    try {
      const toRad = (deg: number) => (deg * Math.PI) / 180;
      const R = 6371; // Earth radius in km
      const dLat = toRad(to.latitude - from.latitude);
      const dLon = toRad(to.longitude - from.longitude);
      const lat1 = toRad(from.latitude);
      const lat2 = toRad(to.latitude);

      const a = Math.sin(dLat / 2) ** 2 + Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const km = R * c;
      return { success: true, data: { kilometers: km, meters: Math.round(km * 1000) } };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Failed to calculate distance' } };
    }
  }

  // Without lat/lng in schema, approximate by returning top providers (approved) and let caller post-filter
  async getProvidersNearLocation(lat: number, lng: number, radiusKm: number): Promise<ApiResponse<ProviderProfile[]>> {
    try {
      const { data, error } = await supabase
        .from('provider_profiles')
        .select('*')
        .eq('verification_status', 'approved')
        .order('rating', { ascending: false })
        .limit(50);

      if (error) throw error;

      // Schema lacks coordinates; return list for client to filter using calculateDistance if they have coordinates
      return { success: true, data: (data || []) as ProviderProfile[] };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Failed to fetch providers' } };
    }
  }

  // Service areas not modeled in current schema; return empty list to avoid schema drift
  async getServiceAreas(_providerId: string): Promise<ApiResponse<ServiceArea[]>> {
    return { success: true, data: [] };
  }

  // Validate if a location is within provider service areas (no-op without schema support)
  async validateServiceArea(_providerId: string, _clientLocation: Coordinates): Promise<ApiResponse<boolean>> {
    return { success: true, data: true };
  }
}

export const geoLocationService = new GeoLocationService();

