// Enhanced domain models with media, subscriptions, and advanced features
import type { Category, ProviderProfile, User, Review } from './models';

export interface MediaItem {
  id: string;
  url: string;
  type: 'image' | 'document' | 'video';
  filename: string;
  size: number; // in bytes
  mime_type: string;
  description?: string;
  alt_text?: string;
  order?: number; // for ordering multiple images
  metadata?: {
    width?: number;
    height?: number;
    duration?: number; // for videos
    [key: string]: any;
  };
  uploaded_by: string; // user_id
  created_at: string;
  updated_at: string;
}

export interface ListingMedia {
  id: string;
  listing_id: string;
  media_id: string;
  media_type: 'primary' | 'gallery' | 'document';
  order: number;
  created_at: string;
  
  // Relations
  media?: MediaItem;
}

// Enhanced Listing with media support
export interface EnhancedListing {
  id: string;
  provider_id: string;
  category_id: string;
  title: string;
  description: string;
  price?: number;
  price_type: 'fixed' | 'negotiable' | 'quote' | 'range';
  price_range?: { min: number; max: number };
  location?: string;
  service_area?: string[]; // multiple locations for mobile services
  status: 'draft' | 'pending' | 'active' | 'paused' | 'rejected' | 'expired';
  views: number;
  contacts: number;
  featured: boolean;
  boost_level: 0 | 1 | 2 | 3; // 0 = normal, 3 = top boost
  availability: {
    type: 'always' | 'scheduled' | 'on_demand';
    schedule?: {
      [day: string]: { start: string; end: string; available: boolean };
    };
  };
  tags?: string[];
  seo_keywords?: string[];
  created_at: string;
  updated_at: string;
  expires_at?: string;
  
  // Relations
  category?: Category;
  provider?: ProviderProfile & { user: User };
  media?: ListingMedia[];
  primary_image?: MediaItem;
  reviews?: Review[];
}

// Duration-based subscription packages
export interface SubscriptionPackage {
  id: string;
  name: string;
  slug: string; // 'basic', 'professional', 'enterprise'
  description: string;
  price: number;
  currency: 'USD' | 'EUR' | 'GBP'; // support multiple currencies
  duration: {
    amount: number;
    unit: 'days' | 'weeks' | 'months' | 'years';
  };
  billing_cycle: 'one_time' | 'recurring';
  features: SubscriptionFeature[];
  limits: SubscriptionLimits;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionFeature {
  id: string;
  name: string;
  description: string;
  type: 'boolean' | 'numeric' | 'text';
  value: boolean | number | string;
  display_text: string; // "Unlimited listings", "Up to 10 listings"
}

export interface SubscriptionLimits {
  max_listings: number | null; // null = unlimited
  max_images_per_listing: number;
  max_storage_mb: number | null;
  priority_placement: boolean;
  featured_listings: number;
  boost_credits: number;
  api_calls_per_day: number | null;
  custom_branding: boolean;
  advanced_analytics: boolean;
  priority_support: boolean;
}

// Enhanced subscription with duration tracking
export interface EnhancedSubscription {
  id: string;
  provider_id: string;
  package_id: string;
  stripe_subscription_id?: string;
  status: 'active' | 'inactive' | 'cancelled' | 'expired' | 'past_due';
  started_at: string;
  expires_at: string; // calculated from package duration
  auto_renew: boolean;
  payment_method_id?: string;
  usage: SubscriptionUsage;
  created_at: string;
  updated_at: string;
  
  // Relations
  package?: SubscriptionPackage;
  provider?: ProviderProfile;
}

export interface SubscriptionUsage {
  current_listings: number;
  storage_used_mb: number;
  api_calls_today: number;
  featured_listings_used: number;
  boost_credits_used: number;
  last_updated: string;
}

// Enhanced Provider Profile
export interface EnhancedProviderProfile {
  id: string;
  user_id: string;
  business_name: string;
  business_type: string;
  description?: string;
  phone_number?: string;
  address?: string;
  city: string;
  service_areas: string[]; // multiple service areas
  verification_status: 'pending' | 'approved' | 'rejected' | 'suspended';
  verification_documents: MediaItem[];
  business_hours?: {
    [day: string]: { start: string; end: string; closed: boolean };
  };
  website?: string;
  social_links?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
  specialties: string[];
  certifications: string[];
  rating: number;
  total_reviews: number;
  response_time_hours: number;
  completion_rate: number;
  repeat_customer_rate: number;
  created_at: string;
  updated_at: string;
  
  // Relations
  user?: User;
  logo?: MediaItem;
  gallery?: MediaItem[];
  subscription?: EnhancedSubscription;
}

// Analytics and reporting models
export interface ProviderAnalytics {
  provider_id: string;
  period: {
    start: string;
    end: string;
    type: 'day' | 'week' | 'month' | 'quarter' | 'year';
  };
  metrics: {
    total_views: number;
    total_contacts: number;
    total_bookings: number;
    total_revenue: number;
    conversion_rate: number; // contacts to bookings
    average_order_value: number;
    customer_satisfaction: number;
    response_time_hours: number;
  };
  breakdown: {
    by_listing: Array<{
      listing_id: string;
      listing_title: string;
      views: number;
      contacts: number;
      bookings: number;
      revenue: number;
    }>;
    by_category: Array<{
      category_id: string;
      category_name: string;
      performance: number;
    }>;
    by_location: Array<{
      location: string;
      performance: number;
    }>;
  };
  trends: {
    views_trend: number; // percentage change
    contacts_trend: number;
    revenue_trend: number;
  };
  earningsOverview?: {
    totalEarnings: number;
    thisMonth: number;
    lastMonth: number;
    growth: number;
  };
  topServices?: Array<{
    id: string;
    name: string;
    earnings: number;
    bookings: number;
  }>;
  pendingPayout?: number;
  nextPayoutDate?: string;
}

// Notification system
export interface Notification {
  id: string;
  user_id: string;
  type: 'booking' | 'review' | 'payment' | 'subscription' | 'verification' | 'promotional';
  title: string;
  message: string;
  action_url?: string;
  action_text?: string;
  is_read: boolean;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  expires_at?: string;
  metadata?: {
    [key: string]: any;
  };
  created_at: string;
  read_at?: string;
}

// Review system enhancement
export interface EnhancedReview {
  id: string;
  listing_id: string;
  booking_id?: string; // if from actual booking
  customer_id: string;
  provider_id: string;
  rating: number;
  comment?: string;
  aspects: {
    quality: number;
    communication: number;
    timeliness: number;
    value: number;
  };
  images?: MediaItem[];
  status: 'pending' | 'approved' | 'rejected';
  provider_response?: string;
  provider_responded_at?: string;
  helpful_votes: number;
  created_at: string;
  updated_at: string;
  
  // Relations
  customer?: User;
  listing?: EnhancedListing;
  media?: MediaItem[];
}

// Payment and transaction models
export interface Transaction {
  id: string;
  provider_id: string;
  type: 'subscription' | 'boost' | 'featured_listing' | 'commission';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_method: string;
  stripe_payment_intent_id?: string;
  description: string;
  metadata?: {
    [key: string]: any;
  };
  created_at: string;
  updated_at: string;
}

// Request/Response types for services
export interface CreateMediaRequest {
  file: File | Blob;
  type: 'image' | 'document' | 'video';
  description?: string;
  alt_text?: string;
}

export interface CreateEnhancedListingRequest {
  title: string;
  description: string;
  categoryId: string;
  price?: number;
  priceType: 'fixed' | 'negotiable' | 'quote' | 'range';
  priceRange?: { min: number; max: number };
  location?: string;
  serviceAreas?: string[];
  availability: {
    type: 'always' | 'scheduled' | 'on_demand';
    schedule?: { [day: string]: { start: string; end: string; available: boolean } };
  };
  tags?: string[];
  mediaIds?: string[];
  primaryImageId?: string;
}

export interface SubscribeRequest {
  packageId: string;
  paymentMethodId: string;
  autoRenew?: boolean;
}

export interface AnalyticsRequest {
  providerId: string;
  period: {
    start: string;
    end: string;
    type: 'day' | 'week' | 'month' | 'quarter' | 'year';
  };
  metrics?: string[]; // specific metrics to include
}

// Search and filtering enhancements
export interface EnhancedSearchFilters {
  query?: string;
  categoryId?: string;
  priceMin?: number;
  priceMax?: number;
  location?: string;
  serviceArea?: string;
  rating?: number;
  availability?: 'always' | 'today' | 'this_week';
  features?: string[]; // specific features/tags
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'rating' | 'distance' | 'newest';
  hasImages?: boolean;
  verifiedProviders?: boolean;
}
