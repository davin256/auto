import { supabase } from './supabase';
import { Rating, CreateRatingRequest, ApiResponse } from '../types/models';

class RatingService {
  async createRating(request: CreateRatingRequest): Promise<ApiResponse<Rating>> {
    try {
      const user = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from('ratings')
        .insert({
          booking_id: request.bookingId,
          client_id: user.data.user?.id,
          provider_id: await this.getProviderIdFromBooking(request.bookingId),
          rating: request.rating,
          comment: request.comment,
          images: request.images
        })
        .select(`
          *,
          booking:bookings(*),
          client:users!client_id(*),
          provider:users!provider_id(*)
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getRating(ratingId: string): Promise<ApiResponse<Rating>> {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select(`
          *,
          booking:bookings(*),
          client:users!client_id(*),
          provider:users!provider_id(*)
        `)
        .eq('id', ratingId)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getProviderRatings(providerId: string): Promise<ApiResponse<Rating[]>> {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select(`
          *,
          booking:bookings(*),
          client:users!client_id(*),
          provider:users!provider_id(*)
        `)
        .eq('provider_id', providerId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getUserRatings(userId: string): Promise<ApiResponse<Rating[]>> {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select(`
          *,
          booking:bookings(*),
          client:users!client_id(*),
          provider:users!provider_id(*)
        `)
        .eq('client_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getRatingByBooking(bookingId: string): Promise<ApiResponse<Rating | null>> {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select(`
          *,
          booking:bookings(*),
          client:users!client_id(*),
          provider:users!provider_id(*)
        `)
        .eq('booking_id', bookingId)
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows returned

      return { success: true, data: data || null };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getProviderAverageRating(providerId: string): Promise<ApiResponse<{ average: number; count: number }>> {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select('rating')
        .eq('provider_id', providerId);

      if (error) throw error;

      if (!data || data.length === 0) {
        return { success: true, data: { average: 0, count: 0 } };
      }

      const total = data.reduce((sum, rating) => sum + rating.rating, 0);
      const average = Number((total / data.length).toFixed(1));

      return { success: true, data: { average, count: data.length } };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  // Detailed analytics: distribution and last-30 average
  async getDetailedRatingAnalytics(providerId: string): Promise<ApiResponse<{ average: number; count: number; distribution: Record<number, number>; last30Avg: number }>> {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select('rating, created_at')
        .eq('provider_id', providerId);
      if (error) throw error;
      const ratings = data || [];
      const count = ratings.length;
      const sum = ratings.reduce((s: number, r: any) => s + (Number(r.rating) || 0), 0);
      const average = count ? Math.round((sum / count) * 10) / 10 : 0;
      const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as any;
      for (const r of ratings) {
        const val = Math.max(1, Math.min(5, Number((r as any).rating) || 0));
        distribution[val] = (distribution[val] || 0) + 1;
      }
      const since = new Date(Date.now() - 30 * 864e5).toISOString();
      const last30 = ratings.filter((r: any) => r.created_at >= since);
      const last30Avg = last30.length ? Math.round((last30.reduce((s: number, r: any) => s + Number(r.rating), 0) / last30.length) * 10) / 10 : 0;
      return { success: true, data: { average, count, distribution, last30Avg } };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  // Trend by month (last 6 months)
  async getRatingTrends(providerId: string, period: 'monthly' | 'weekly' = 'monthly'): Promise<ApiResponse<Array<{ period: string; average: number; count: number }>>> {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select('rating, created_at')
        .eq('provider_id', providerId);
      if (error) throw error;
      const rows = data || [];
      const bucket = new Map<string, number[]>();
      const fmtMonth = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      for (const r of rows) {
        const d = new Date((r as any).created_at);
        const key = fmtMonth(d);
        const arr = bucket.get(key) || [];
        arr.push(Number((r as any).rating) || 0);
        bucket.set(key, arr);
      }
      const result = Array.from(bucket.entries())
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .slice(-6)
        .map(([period, arr]) => ({ period, average: arr.length ? Math.round((arr.reduce((s, v) => s + v, 0) / arr.length) * 10) / 10 : 0, count: arr.length }));
      return { success: true, data: result };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  // Benchmark: compare provider rating to city average from provider_profiles
  async getBenchmarkRatings(providerId: string): Promise<ApiResponse<{ provider: number; cityAverage: number; delta: number }>> {
    try {
      // Fetch provider profile to get city and rating
      const { data: profile } = await supabase
        .from('provider_profiles')
        .select('id, user_id, city, rating')
        .eq('id', providerId)
        .single();
      const city = (profile as any)?.city;
      const providerRating = Number((profile as any)?.rating) || 0;
      if (!city) return { success: true, data: { provider: providerRating, cityAverage: providerRating, delta: 0 } };
      const { data: peers } = await supabase
        .from('provider_profiles')
        .select('rating')
        .eq('city', city)
        .eq('verification_status', 'approved');
      const vals = (peers || []).map((p: any) => Number(p.rating) || 0).filter(v => v > 0);
      const cityAvg = vals.length ? Math.round((vals.reduce((s, v) => s + v, 0) / vals.length) * 10) / 10 : providerRating;
      const delta = Math.round((providerRating - cityAvg) * 10) / 10;
      return { success: true, data: { provider: providerRating, cityAverage: cityAvg, delta } };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  // Send a single rating reminder (maps to review reminder)
  async sendRatingReminders(bookingId: string): Promise<ApiResponse<{ sent: boolean }>> {
    try {
      const { notificationService } = await import('@/src/services/notificationService');
      const { data: booking, error } = await supabase
        .from('bookings')
        .select('id, client_id')
        .eq('id', bookingId)
        .single();
      if (error) throw error;
      const res = await notificationService.sendMarketplaceNotification('review_reminder' as any, (booking as any).client_id, { bookingId });
      return { success: true, data: { sent: !!res.success } };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  private async getProviderIdFromBooking(bookingId: string): Promise<string> {
    const { data, error } = await supabase
      .from('bookings')
      .select('provider_id')
      .eq('id', bookingId)
      .single();

    if (error || !data) {
      throw new Error('Could not find booking or provider');
    }

    return data.provider_id;
  }
}

export const ratingService = new RatingService();
