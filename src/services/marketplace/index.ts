export * from './fixtures/categories';
export * from './fixtures/listings';
export * from './fixtures/providers';
export * from './fixtures/subscriptions';
export * from './fixtures/reviews';
export * from './api';

import { categories } from './fixtures/categories';
import { listings } from './fixtures/listings';
import { providers } from './fixtures/providers';
import { subscriptions } from './fixtures/subscriptions';
import { reviews } from './fixtures/reviews';

import type { Listing, Subscription } from '@/src/types/models';

export const getCategories = () => categories;

export const getListings = () => listings;

export const getListingsByCategory = (categoryId: string): Readonly<Listing[]> =>
  listings.filter((l) => l.category_id === categoryId);

export const getProviderListings = (providerId: string): Readonly<Listing[]> =>
  listings.filter((l) => l.provider_id === providerId);

export const getProviderSubscription = (providerId: string): Subscription | undefined =>
  subscriptions.find((s) => s.provider_id === providerId);

export const getReviewsForListing = (listingId: string) =>
  reviews.filter((r) => r.listing_id === listingId);

export const getProviders = () => providers;
