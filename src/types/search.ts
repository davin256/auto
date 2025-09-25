import type { Listing, ProviderProfile, SearchFilters, ApiResponse } from '@/src/types/models';
import type { ProviderSearchFilters } from '@/src/interfaces/IProviderService';

// Generic search results wrapper
export interface SearchResults<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

// Popular search entry (e.g., aggregated from usage)
export interface PopularSearch {
  query: string;
  count: number;
}

// Saved search and alerts (requires DB support; stubbed in service)
export interface SearchQuery {
  type: 'listings' | 'providers';
  query: string;
  filters?: SearchFilters | ProviderSearchFilters | Record<string, unknown>;
  createdAt?: string;
}

export interface SavedSearch {
  id: string;
  userId: string;
  query: SearchQuery;
  createdAt: string;
}

export interface SearchCriteria {
  type: 'listings' | 'providers';
  query: string;
  filters?: SearchFilters | ProviderSearchFilters | Record<string, unknown>;
}

export interface SearchAlert {
  id: string;
  userId: string;
  criteria: SearchCriteria;
  active: boolean;
  createdAt: string;
}

export type FilterOptions =
  | {
      type: 'listings';
      categories: Array<{ id: string; name: string }>;
      locations: string[];
      price: { min: number | null; max: number | null };
    }
  | {
      type: 'providers';
      cities: string[];
      ratings: number[];
    };

