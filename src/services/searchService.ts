import { supabase } from './supabase';
import type {
  Listing,
  ProviderProfile,
  SearchFilters,
  ApiResponse,
} from '@/src/types/models';
import type { ProviderSearchFilters } from '@/src/interfaces/IProviderService';
import type {
  SearchResults,
  PopularSearch,
  FilterOptions,
  SavedSearch,
  SearchQuery,
  SearchAlert,
  SearchCriteria,
} from '@/src/types/search';

export class SearchService {
  // Listings search with basic filters and pagination
  async searchListings(
    query: string,
    filters: SearchFilters = {},
    page: number = 1,
    limit: number = 20
  ): Promise<ApiResponse<SearchResults<Listing>>> {
    try {
      const from = Math.max(0, (page - 1) * limit);
      const to = from + limit - 1;

      let qb = supabase
        .from('listings')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(from, to);

      if (query) {
        qb = qb.or(`title.ilike.%${query}%,description.ilike.%${query}%`);
      }

      if (filters.categoryId && filters.categoryId !== 'all') {
        qb = qb.eq('category_id', filters.categoryId);
      }

      if (typeof filters.priceMin === 'number') {
        qb = qb.gte('price', filters.priceMin);
      }

      if (typeof filters.priceMax === 'number') {
        qb = qb.lte('price', filters.priceMax);
      }

      if (filters.location && filters.location !== 'all') {
        qb = qb.ilike('location', `%${filters.location}%`);
      }

      const { data, error, count } = await qb;

      if (error) throw error;

      return {
        success: true,
        data: {
          items: (data as Listing[]) || [],
          total: count ?? ((data as Listing[])?.length ?? 0),
          page,
          limit,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error: { message: error?.message || 'Failed to search listings' },
      };
    }
  }

  // Provider search with filters and pagination
  async searchProviders(
    query: string,
    filters: ProviderSearchFilters = {},
    page: number = 1,
    limit: number = 20
  ): Promise<ApiResponse<SearchResults<ProviderProfile>>> {
    try {
      const from = Math.max(0, (page - 1) * limit);
      const to = from + limit - 1;

      let qb = supabase
        .from('provider_profiles')
        .select('*', { count: 'exact' })
        .eq('verification_status', 'approved')
        .range(from, to)
        .order('rating', { ascending: false });

      if (query) {
        qb = qb.or(`business_name.ilike.%${query}%,description.ilike.%${query}%`);
      }

      if (filters.city) {
        qb = qb.ilike('city', `%${filters.city}%`);
      }

      if (typeof filters.rating_min === 'number') {
        qb = qb.gte('rating', filters.rating_min);
      }

      if (filters.specialties && filters.specialties.length) {
        qb = qb.contains('specialties', filters.specialties);
      }

      const { data, error, count } = await qb;

      if (error) throw error;

      return {
        success: true,
        data: {
          items: (data as ProviderProfile[]) || [],
          total: count ?? ((data as ProviderProfile[])?.length ?? 0),
          page,
          limit,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error: { message: error?.message || 'Failed to search providers' },
      };
    }
  }

  // Suggestions across service items, categories, and providers
  async getSearchSuggestions(query: string): Promise<ApiResponse<string[]>> {
    try {
      if (!query || query.length < 2) {
        return { success: true, data: [] };
      }

      const [serviceItems, categories, providers] = await Promise.all([
        supabase
          .from('service_items')
          .select('name')
          .ilike('name', `%${query}%`)
          .limit(5),
        supabase
          .from('categories')
          .select('name')
          .ilike('name', `%${query}%`)
          .limit(5),
        supabase
          .from('provider_profiles')
          .select('business_name')
          .ilike('business_name', `%${query}%`)
          .limit(5),
      ]);

      const names = new Set<string>();
      (serviceItems.data || []).forEach((r: any) => names.add(String(r.name)));
      (categories.data || []).forEach((r: any) => names.add(String(r.name)));
      (providers.data || []).forEach((r: any) => names.add(String(r.business_name)));

      const suggestions = Array.from(names).slice(0, 10);
      return { success: true, data: suggestions };
    } catch (error: any) {
      return { success: false, error: { message: error?.message || 'Failed to get suggestions' } };
    }
  }

  // Popular searches from proxy metric (service item provider counts)
  async getPopularSearches(): Promise<ApiResponse<PopularSearch[]>> {
      try {
        const { data, error } = await supabase
          .from('service_items')
          .select('name, provider_services(count)')
          .order('provider_services', { ascending: false })
          .limit(10);

        if (error) throw error;

        const popular: PopularSearch[] = (data || []).map((row: any) => ({
          query: row.name,
          count: Array.isArray(row.provider_services) && row.provider_services.length > 0
            ? Number(row.provider_services[0].count) || 0
            : 0,
        }));

        return { success: true, data: popular };
      } catch (error: any) {
        return { success: false, error: { message: error?.message || 'Failed to get popular searches' } };
      }
  }

  // Saved searches (requires DB schema) — safe stubs
  async saveSearch(_userId: string, _searchQuery: SearchQuery): Promise<ApiResponse<SavedSearch>> {
    return {
      success: false,
      error: { message: 'saveSearch not implemented; requires server-side tables' },
    };
  }

  async getUserSavedSearches(_userId: string): Promise<ApiResponse<SavedSearch[]>> {
    return { success: true, data: [] };
  }

  async createSearchAlert(_userId: string, _criteria: SearchCriteria): Promise<ApiResponse<SearchAlert>> {
    return {
      success: false,
      error: { message: 'createSearchAlert not implemented; requires server-side tables' },
    };
  }

  async getFilterOptions(type: 'listings' | 'providers'): Promise<ApiResponse<FilterOptions>> {
    try {
      if (type === 'listings') {
        const [cats, minPriceRes, maxPriceRes, locationsRes] = await Promise.all([
          supabase.from('categories').select('id, name').order('name', { ascending: true }),
          supabase.from('listings').select('price').order('price', { ascending: true }).limit(1),
          supabase.from('listings').select('price').order('price', { ascending: false }).limit(1),
          supabase.from('listings').select('location').order('location', { ascending: true }),
        ]);

        const categories = (cats.data || []) as Array<{ id: string; name: string }>;
        const min = (minPriceRes.data && minPriceRes.data[0] && typeof minPriceRes.data[0].price === 'number')
          ? (minPriceRes.data[0].price as number)
          : null;
        const max = (maxPriceRes.data && maxPriceRes.data[0] && typeof maxPriceRes.data[0].price === 'number')
          ? (maxPriceRes.data[0].price as number)
          : null;
        const locations = Array.from(
          new Set<string>(
            ((locationsRes.data || []) as Array<{ location?: string | null }>)
              .map((r) => (r.location ? String(r.location) : ''))
              .filter((s) => !!s)
          )
        );

        return {
          success: true,
          data: { type: 'listings', categories, locations, price: { min, max } },
        };
      } else {
        const citiesRes = await supabase
          .from('provider_profiles')
          .select('city')
          .order('city', { ascending: true });

        const cities = Array.from(
          new Set<string>(
            ((citiesRes.data || []) as Array<{ city?: string | null }>).
              map((r) => (r.city ? String(r.city) : '')).
              filter((s) => !!s)
          )
        );

        return {
          success: true,
          data: { type: 'providers', cities, ratings: [5, 4, 3, 2, 1] },
        };
      }
    } catch (error: any) {
      return { success: false, error: { message: error?.message || 'Failed to get filter options' } };
    }
  }

  async trackSearchEvent(_query: string, _results: number, _userId?: string): Promise<ApiResponse<void>> {
    try {
      // Placeholder: wire to analytics table or service as available
      console.log('[search] query tracked', { query: _query, results: _results, userId: _userId });
      return { success: true, data: null };
    } catch (error: any) {
      return { success: false, error: { message: error?.message || 'Failed to track search event' } };
    }
  }
}

export const searchService = new SearchService();

