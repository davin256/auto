import { supabase } from '@/src/services/supabase';
import type { Category } from '@/src/types/models';
import type { Listing } from '@/src/types/models';
import type { Subscription } from '@/src/types/models';
import type { ProviderProfile } from '@/src/types/models';
import type { Review } from '@/src/types/models';

// Helpers
type Result<T> = { data: T | null; error: string | null };

const mapError = (error: unknown): string => {
  if (!error) return null as unknown as string;
  if (typeof error === 'string') return error;
  if (typeof error === 'object' && error && 'message' in error) return String((error as any).message);
  return 'Unknown error';
};

// Categories
export async function listCategories(): Promise<Result<Category[]>> {
  const { data, error } = await supabase.from('categories').select('*').order('name');
  return { data, error: error?.message ?? null };
}

export async function getCategoryById(id: string): Promise<Result<Category>> {
  const { data, error } = await supabase.from('categories').select('*').eq('id', id).single();
  return { data, error: error?.message ?? null };
}

// Listings
export type ListingInsert = Omit<Listing, 'id' | 'created_at'>;
export type ListingUpdate = Partial<Omit<Listing, 'id' | 'created_at'>>;

export async function listListings(): Promise<Result<Listing[]>> {
  const { data, error } = await supabase.from('listings').select('*').order('created_at', { ascending: false });
  return { data, error: error?.message ?? null };
}

export async function listFeaturedListings(limit: number = 6): Promise<Result<Listing[]>> {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(limit);
  return { data, error: error?.message ?? null };
}

export async function listListingsByCategory(category_id: string): Promise<Result<Listing[]>> {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('category_id', category_id)
    .order('created_at', { ascending: false });
  return { data, error: error?.message ?? null };
}

export interface ListByCategoryOptions {
  page?: number; // 1-based
  limit?: number; // default 10
  priceMin?: number;
  priceMax?: number;
  location?: string; // ilike match
}

export async function listListingsByCategoryPaged(
  category_id: string,
  opts: ListByCategoryOptions = {}
): Promise<Result<Listing[]>> {
  const page = Math.max(1, opts.page ?? 1);
  const limit = Math.max(1, opts.limit ?? 10);
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from('listings')
    .select('*')
    .eq('category_id', category_id)
    .order('created_at', { ascending: false })
    .range(from, to);

  if (typeof opts.priceMin === 'number') query = query.gte('price', opts.priceMin);
  if (typeof opts.priceMax === 'number') query = query.lte('price', opts.priceMax);
  if (opts.location && opts.location !== 'all') query = query.ilike('location', `%${opts.location}%`);

  const { data, error } = await query;
  return { data, error: error?.message ?? null };
}

export async function listListingsByProvider(provider_id: string): Promise<Result<Listing[]>> {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('provider_id', provider_id)
    .order('created_at', { ascending: false });
  return { data, error: error?.message ?? null };
}

export async function getListing(id: string): Promise<Result<Listing>> {
  const { data, error } = await supabase.from('listings').select('*').eq('id', id).single();
  return { data, error: error?.message ?? null };
}

export async function createListing(input: ListingInsert): Promise<Result<Listing>> {
  const { data, error } = await supabase.from('listings').insert(input).select('*').single();
  return { data, error: error?.message ?? null };
}

export async function updateListing(id: string, patch: ListingUpdate): Promise<Result<Listing>> {
  const { data, error } = await supabase.from('listings').update(patch).eq('id', id).select('*').single();
  return { data, error: error?.message ?? null };
}

export async function deleteListing(id: string): Promise<Result<null>> {
  const { error } = await supabase.from('listings').delete().eq('id', id);
  return { data: null, error: error?.message ?? null };
}

// Provider Profiles
export type ProviderProfileUpsert = Omit<ProviderProfile, 'created_at' | 'id'> & { id?: string };

export async function getProviderProfile(user_id: string): Promise<Result<ProviderProfile>> {
  const { data, error } = await supabase.from('provider_profiles').select('*').eq('user_id', user_id).single();
  return { data, error: error?.message ?? null };
}

export async function upsertProviderProfile(profile: ProviderProfileUpsert): Promise<Result<ProviderProfile>> {
  const { data, error } = await supabase.from('provider_profiles').upsert(profile, { onConflict: 'id' }).select('*').single();
  return { data, error: error?.message ?? null };
}

// Subscriptions
export type SubscriptionUpsert = Omit<Subscription, 'created_at' | 'id'> & { id?: string };

export async function getProviderSubscription(provider_id: string): Promise<Result<Subscription>> {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('provider_id', provider_id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
  return { data, error: error?.message ?? null };
}

export async function upsertSubscription(payload: SubscriptionUpsert): Promise<Result<Subscription>> {
  const { data, error } = await supabase.from('subscriptions').upsert(payload, { onConflict: 'id' }).select('*').single();
  return { data, error: error?.message ?? null };
}

// Reviews
export type ReviewInsert = Omit<Review, 'id' | 'created_at'>;

export async function listReviewsByListing(listing_id: string): Promise<Result<Review[]>> {
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('listing_id', listing_id)
    .order('created_at', { ascending: false });
  return { data, error: error?.message ?? null };
}

export async function addReview(payload: ReviewInsert): Promise<Result<Review>> {
  const { data, error } = await supabase.from('reviews').insert(payload).select('*').single();
  return { data, error: error?.message ?? null };
}

export async function deleteReview(id: string): Promise<Result<null>> {
  const { error } = await supabase.from('reviews').delete().eq('id', id);
  return { data: null, error: error?.message ?? null };
}
