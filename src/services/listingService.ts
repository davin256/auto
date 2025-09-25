import { supabase } from './supabase';
import type { ApiResponse, Listing } from '@/src/types/models';
import type {
  SearchFilters as ListingSearchFilters,
  PaginatedResponse as IListPaginatedResponse,
  ListingAnalytics,
} from '@/src/interfaces/IListingService';

function toPaginated<T>(items: T[], page: number, limit: number, total: number): IListPaginatedResponse<T> {
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, limit)));
  return {
    data: items,
    total_count: total,
    page,
    per_page: limit,
    total_pages: totalPages,
    has_next_page: page < totalPages,
    has_prev_page: page > 1,
  };
}

class ListingService {
  async createListing(input: Omit<Listing, 'id' | 'created_at' | 'updated_at' | 'views' | 'contacts' | 'status'> & { status?: Listing['status'] }): Promise<ApiResponse<Listing>> {
    try {
      const insert = {
        provider_id: input.provider_id,
        category_id: input.category_id,
        title: input.title,
        description: input.description,
        price: input.price ?? null,
        price_type: input.price_type,
        images: input.images ?? [],
        location: typeof input.location === 'string' ? input.location : (input.location as any) ?? null,
        status: (input as any).status ?? 'pending',
      } as Partial<Listing>;

      const { data, error } = await supabase
        .from('listings')
        .insert(insert)
        .select('*')
        .single();

      if (error) throw error;
      return { success: true, data: data as Listing };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async updateListing(listingId: string, updates: Partial<Listing>): Promise<ApiResponse<Listing>> {
    try {
      const { data, error } = await supabase
        .from('listings')
        .update(updates)
        .eq('id', listingId)
        .select('*')
        .single();

      if (error) throw error;
      return { success: true, data: data as Listing };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async deleteListing(listingId: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase.from('listings').delete().eq('id', listingId);
      if (error) throw error;
      return { success: true, data: undefined };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getListingById(listingId: string): Promise<ApiResponse<Listing>> {
    try {
      const { data, error } = await supabase.from('listings').select('*').eq('id', listingId).single();
      if (error) throw error;
      return { success: true, data: data as Listing };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getListingsByProvider(providerId: string): Promise<ApiResponse<Listing[]>> {
    try {
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('provider_id', providerId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return { success: true, data: (data || []) as Listing[] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async searchListings(filters: ListingSearchFilters = {}, page = 1, limit = 20): Promise<ApiResponse<IListPaginatedResponse<Listing>>> {
    try {
      const from = Math.max(0, (page - 1) * limit);
      const to = from + limit - 1;

      let qb = supabase
        .from('listings')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(from, to);

      if (filters.category_id) qb = qb.eq('category_id', filters.category_id);
      if (filters.provider_id) qb = qb.eq('provider_id', filters.provider_id);
      if (filters.location) qb = qb.ilike('location', `%${filters.location}%`);
      if (typeof filters.price_min === 'number') qb = qb.gte('price', filters.price_min);
      if (typeof filters.price_max === 'number') qb = qb.lte('price', filters.price_max);
      if (filters.status) {
        if (Array.isArray(filters.status)) qb = qb.in('status', filters.status);
        else qb = qb.eq('status', filters.status);
      }
      if ((filters as any).sort_by) {
        const sortBy = (filters as any).sort_by as string;
        const sortOrder = ((filters as any).sort_order as 'asc' | 'desc') || 'desc';
        if (['created_at', 'updated_at', 'views', 'price'].includes(sortBy)) {
          qb = qb.order(sortBy as any, { ascending: sortOrder === 'asc' });
        }
      }

      const { data, error, count } = await qb;
      if (error) throw error;

      return {
        success: true,
        data: toPaginated((data || []) as Listing[], page, limit, count ?? (data?.length || 0)),
      };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getListingsByCategory(categoryId: string): Promise<ApiResponse<Listing[]>> {
    try {
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('category_id', categoryId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return { success: true, data: (data || []) as Listing[] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getFeaturedListings(limit = 10): Promise<ApiResponse<Listing[]>> {
    try {
      // No 'featured' column in current schema: approximate by highest views among active listings
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('status', 'active')
        .order('views', { ascending: false })
        .limit(limit);
      if (error) throw error;
      return { success: true, data: (data || []) as Listing[] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getRecentListings(limit = 10): Promise<ApiResponse<Listing[]>> {
    try {
      const { data, error } = await supabase
        .from('listings')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(limit);
      if (error) throw error;
      return { success: true, data: (data || []) as Listing[] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async updateListingStatus(listingId: string, status: Listing['status']): Promise<ApiResponse<Listing>> {
    try {
      const { data, error } = await supabase
        .from('listings')
        .update({ status })
        .eq('id', listingId)
        .select('*')
        .single();
      if (error) throw error;
      return { success: true, data: data as Listing };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async incrementListingViews(listingId: string): Promise<ApiResponse<void>> {
    try {
      const { data, error } = await supabase
        .from('listings')
        .select('views')
        .eq('id', listingId)
        .single();
      if (error) throw error;
      const current = (data?.views as number) ?? 0;
      const { error: upErr } = await supabase.from('listings').update({ views: current + 1 }).eq('id', listingId);
      if (upErr) throw upErr;
      return { success: true, data: undefined };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async incrementListingContacts(listingId: string): Promise<ApiResponse<void>> {
    try {
      const { data, error } = await supabase
        .from('listings')
        .select('contacts')
        .eq('id', listingId)
        .single();
      if (error) throw error;
      const current = (data?.contacts as number) ?? 0;
      const { error: upErr } = await supabase.from('listings').update({ contacts: current + 1 }).eq('id', listingId);
      if (upErr) throw upErr;
      return { success: true, data: undefined };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getListingAnalytics(listingId: string): Promise<ApiResponse<ListingAnalytics>> {
    try {
      const [{ data: listing, error: lErr }, { data: reviews, error: rErr }] = await Promise.all([
        supabase.from('listings').select('views, contacts').eq('id', listingId).single(),
        supabase.from('reviews').select('rating').eq('listing_id', listingId),
      ]);
      if (lErr) throw lErr;
      if (rErr) throw rErr;

      const views = Number(listing?.views || 0);
      const contacts = Number(listing?.contacts || 0);
      const totalReviews = Array.isArray(reviews) ? reviews.length : 0;
      const avgRating = totalReviews
        ? (reviews as any[]).reduce((s, r) => s + Number(r.rating || 0), 0) / totalReviews
        : 0;

      const analytics: ListingAnalytics = {
        total_views: views,
        unique_views: views, // unique tracking not available; approximate
        total_contacts: contacts,
        contact_rate: views ? Number((contacts / views).toFixed(3)) : 0,
        total_bookings: 0, // no direct linkage in current schema
        booking_rate: 0,
        revenue_generated: 0, // requires payment/transactions table
        average_rating: Number(avgRating.toFixed(2)),
        total_reviews: totalReviews,
        performance_score: Math.min(100, Math.round((contacts * 2 + views * 0.1 + avgRating * 10))),
        trending_metrics: {
          view_trend_7d: 0,
          contact_trend_7d: 0,
          booking_trend_7d: 0,
        },
        geographic_performance: [],
        seasonal_performance: [],
      };

      return { success: true, data: analytics };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }
}

export const listingService = new ListingService();
