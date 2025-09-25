import { ApiResponse } from '@/src/types/models';

// Listing-related types
export interface Listing {
  id: string;
  provider_id: string;
  category_id: string;
  title: string;
  description: string;
  price?: number;
  price_type: 'fixed' | 'negotiable' | 'quote' | 'range';
  price_range?: { min: number; max: number };
  images: string[];
  location?: string;
  service_areas: string[];
  status: 'draft' | 'pending' | 'active' | 'paused' | 'rejected' | 'expired';
  views: number;
  contacts: number;
  featured: boolean;
  boost_level: number;
  boost_expires_at?: string;
  availability?: {
    schedule_type: 'flexible' | 'fixed' | 'appointment_only';
    working_hours?: Record<string, { open: string; close: string; closed: boolean }>;
    advance_booking_days?: number;
    instant_booking?: boolean;
  };
  tags: string[];
  seo_keywords: string[];
  external_links?: {
    website?: string;
    social?: Record<string, string>;
  };
  verification_status: 'unverified' | 'pending' | 'verified';
  quality_score: number;
  expires_at?: string;
  created_at: string;
  updated_at: string;
  
  // Joined data
  provider?: any; // ProviderProfile
  category?: any; // Category
  reviews?: any[]; // Review[]
  bookings?: any[]; // Booking[]
}

export interface CreateListingRequest {
  category_id: string;
  title: string;
  description: string;
  price?: number;
  price_type: 'fixed' | 'negotiable' | 'quote' | 'range';
  price_range?: { min: number; max: number };
  images?: string[];
  location?: string;
  service_areas?: string[];
  availability?: Listing['availability'];
  tags?: string[];
  seo_keywords?: string[];
  external_links?: Listing['external_links'];
}

export interface UpdateListingRequest extends Partial<CreateListingRequest> {
  status?: 'draft' | 'pending' | 'active' | 'paused';
  featured?: boolean;
  boost_level?: number;
  boost_expires_at?: string;
  expires_at?: string;
}

export interface ListingCascadeOptions {
  updateProvider?: boolean;
  updateReviews?: boolean;
  updateBookings?: boolean;
  refreshSearchIndex?: boolean;
  notifyWatchers?: boolean;
  updateAnalytics?: boolean;
}

export interface SearchFilters {
  category_id?: string;
  location?: string;
  city?: string;
  service_areas?: string[];
  price_min?: number;
  price_max?: number;
  price_type?: string;
  provider_id?: string;
  verification_status?: string;
  featured_only?: boolean;
  status?: string | string[];
  tags?: string[];
  coordinates?: [number, number];
  radius_km?: number;
  availability?: {
    date?: string;
    time?: string;
    instant_booking?: boolean;
  };
  quality_score_min?: number;
  created_after?: string;
  sort_by?: 'created_at' | 'updated_at' | 'views' | 'price' | 'quality_score' | 'distance';
  sort_order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total_count: number;
  page: number;
  per_page: number;
  total_pages: number;
  has_next_page: boolean;
  has_prev_page: boolean;
}

export interface ListingAnalytics {
  total_views: number;
  unique_views: number;
  total_contacts: number;
  contact_rate: number;
  total_bookings: number;
  booking_rate: number;
  revenue_generated: number;
  average_rating: number;
  total_reviews: number;
  performance_score: number;
  trending_metrics: {
    view_trend_7d: number; // % change in views
    contact_trend_7d: number;
    booking_trend_7d: number;
  };
  geographic_performance: Array<{
    city: string;
    views: number;
    contacts: number;
    bookings: number;
  }>;
  seasonal_performance: Array<{
    period: string;
    views: number;
    bookings: number;
    revenue: number;
  }>;
}

export interface ListingQualityMetrics {
  title_quality: number;
  description_quality: number;
  image_quality: number;
  completeness_score: number;
  seo_score: number;
  engagement_score: number;
  overall_quality: number;
  improvement_suggestions: string[];
}

export interface ListingBoost {
  id: string;
  listing_id: string;
  boost_type: 'featured' | 'priority' | 'sponsored';
  level: number; // 1-5 boost levels
  cost: number;
  currency: string;
  starts_at: string;
  expires_at: string;
  status: 'active' | 'expired' | 'cancelled';
  performance_metrics: {
    views_increase: number;
    contacts_increase: number;
    bookings_increase: number;
  };
}

export interface IListingService {
  // Basic CRUD Operations
  createListing(providerId: string, data: CreateListingRequest): Promise<ApiResponse<Listing>>;
  getListing(listingId: string): Promise<ApiResponse<Listing>>;
  updateListing(listingId: string, updates: UpdateListingRequest, cascadeOptions?: ListingCascadeOptions): Promise<ApiResponse<Listing>>;
  deleteListing(listingId: string, soft?: boolean): Promise<ApiResponse<void>>;
  
  // Enhanced Read Operations
  getListingById(listingId: string, includeRelations?: string[]): Promise<ApiResponse<Listing>>;
  getProviderListings(providerId: string, status?: string, includeAnalytics?: boolean): Promise<ApiResponse<Listing[]>>;
  getListingsByCategory(categoryId: string, filters?: Partial<SearchFilters>): Promise<ApiResponse<Listing[]>>;
  
  // Advanced Search and Discovery
  searchListings(filters: SearchFilters, page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Listing>>>;
  searchListingsNearby(coordinates: [number, number], radiusKm: number, filters?: Partial<SearchFilters>): Promise<ApiResponse<Listing[]>>;
  getFeaturedListings(limit?: number, location?: string): Promise<ApiResponse<Listing[]>>;
  getTrendingListings(limit?: number, timeframe?: 'daily' | 'weekly' | 'monthly'): Promise<ApiResponse<Listing[]>>;
  getRecommendedListings(userId?: string, listingId?: string, limit?: number): Promise<ApiResponse<Listing[]>>;
  
  // Status Management with Cascades
  publishListing(listingId: string): Promise<ApiResponse<Listing>>;
  pauseListing(listingId: string, reason?: string): Promise<ApiResponse<Listing>>;
  activateListing(listingId: string): Promise<ApiResponse<Listing>>;
  archiveListing(listingId: string): Promise<ApiResponse<Listing>>;
  rejectListing(listingId: string, reason: string): Promise<ApiResponse<Listing>>;
  
  // Media Management
  addImages(listingId: string, images: string[]): Promise<ApiResponse<Listing>>;
  removeImages(listingId: string, imageUrls: string[]): Promise<ApiResponse<Listing>>;
  reorderImages(listingId: string, orderedUrls: string[]): Promise<ApiResponse<Listing>>;
  setFeaturedImage(listingId: string, imageUrl: string): Promise<ApiResponse<Listing>>;
  
  // Pricing and Availability
  updatePricing(listingId: string, pricing: { price?: number; price_type: string; price_range?: { min: number; max: number } }): Promise<ApiResponse<Listing>>;
  updateAvailability(listingId: string, availability: Listing['availability']): Promise<ApiResponse<Listing>>;
  updateServiceAreas(listingId: string, serviceAreas: string[]): Promise<ApiResponse<Listing>>;
  
  // Boost and Promotion
  boostListing(listingId: string, boostType: 'featured' | 'priority' | 'sponsored', level: number, duration: number): Promise<ApiResponse<ListingBoost>>;
  getListingBoosts(listingId: string): Promise<ApiResponse<ListingBoost[]>>;
  cancelBoost(boostId: string): Promise<ApiResponse<void>>;
  
  // Analytics and Performance
  getListingAnalytics(listingId: string, dateRange?: { start: string; end: string }): Promise<ApiResponse<ListingAnalytics>>;
  getQualityMetrics(listingId: string): Promise<ApiResponse<ListingQualityMetrics>>;
  incrementViews(listingId: string, userId?: string): Promise<ApiResponse<void>>;
  incrementContacts(listingId: string, contactType: 'phone' | 'message' | 'email'): Promise<ApiResponse<void>>;
  trackEngagement(listingId: string, action: 'view' | 'contact' | 'bookmark' | 'share', userId?: string): Promise<ApiResponse<void>>;
  
  // Quality and SEO
  analyzeListingQuality(listingId: string): Promise<ApiResponse<ListingQualityMetrics>>;
  optimizeListingSEO(listingId: string): Promise<ApiResponse<{ seo_keywords: string[]; suggestions: string[] }>>;
  updateTags(listingId: string, tags: string[]): Promise<ApiResponse<Listing>>;
  updateSEOKeywords(listingId: string, keywords: string[]): Promise<ApiResponse<Listing>>;
  
  // Cascade Operations
  cascadeProviderUpdate(providerId: string, providerData: { business_name?: string; location?: string; verification_status?: string }): Promise<ApiResponse<{
    updated_listings: number;
    refreshed_search_index: boolean;
  }>>;
  
  cascadeCategoryUpdate(categoryId: string, categoryData: { name?: string; icon?: string }): Promise<ApiResponse<{
    updated_listings: number;
    refreshed_categories: boolean;
  }>>;
  
  cascadePriceUpdate(listingId: string, newPrice: number, priceType: string): Promise<ApiResponse<{
    updated_bookings: number;
    notified_watchers: number;
  }>>;
  
  cascadeAvailabilityUpdate(listingId: string, availability: Listing['availability']): Promise<ApiResponse<{
    updated_bookings: number;
    calendar_synced: boolean;
  }>>;
  
  // Bulk Operations
  bulkUpdateStatus(listingIds: string[], status: string, reason?: string): Promise<ApiResponse<{
    successful_updates: number;
    failed_updates: number;
    errors: Array<{ listing_id: string; error: string }>;
  }>>;
  
  bulkUpdatePricing(listingIds: string[], pricing: { price?: number; price_type: string }): Promise<ApiResponse<{
    successful_updates: number;
    failed_updates: number;
  }>>;
  
  // Moderation and Compliance
  reportListing(listingId: string, reason: string, reportedBy: string): Promise<ApiResponse<void>>;
  moderateListing(listingId: string, action: 'approve' | 'reject' | 'flag', reason?: string): Promise<ApiResponse<Listing>>;
  getReportedListings(status?: string): Promise<ApiResponse<Array<Listing & { reports: any[] }>>>;
  
  // Integration with Other Services
  syncWithBookingSystem(listingId: string): Promise<ApiResponse<void>>;
  syncWithPaymentSystem(listingId: string): Promise<ApiResponse<void>>;
  updateFromExternalSource(listingId: string, externalData: any): Promise<ApiResponse<Listing>>;
  
  // Notification and Communication
  notifyListingWatchers(listingId: string, updateType: string, message: string): Promise<ApiResponse<{
    notifications_sent: number;
    failed_notifications: number;
  }>>;
  
  sendListingUpdateToProvider(listingId: string, updateType: string): Promise<ApiResponse<void>>;
  
  // Validation and Business Rules
  validateListing(listingData: CreateListingRequest | UpdateListingRequest, providerId?: string): Promise<ApiResponse<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  }>>;
  
  checkProviderListingLimits(providerId: string): Promise<ApiResponse<{
    can_create_listing: boolean;
    current_count: number;
    limit: number;
    plan_name: string;
  }>>;
  
  validatePricing(pricing: { price?: number; price_type: string; price_range?: { min: number; max: number } }): Promise<ApiResponse<{
    valid: boolean;
    errors: string[];
  }>>;
  
  // Data Export and Management
  exportListingData(listingId: string): Promise<ApiResponse<{
    listing_data: any;
    analytics_data: any;
    download_url: string;
    expires_at: string;
  }>>;
  
  duplicateListing(listingId: string, updates?: Partial<CreateListingRequest>): Promise<ApiResponse<Listing>>;
  
  // Search Index Management
  refreshSearchIndex(listingId?: string): Promise<ApiResponse<void>>;
  updateSearchKeywords(listingId: string, keywords: string[]): Promise<ApiResponse<void>>;
  
  // Subscription Feature Integration
  checkFeatureAccess(providerId: string, feature: 'boost' | 'featured' | 'priority_listing' | 'advanced_analytics'): Promise<ApiResponse<{
    has_access: boolean;
    feature_limit?: number;
    current_usage?: number;
    upgrade_required?: boolean;
  }>>;
}

// Event types for cascade operations
export interface ListingUpdateEvent {
  listing_id: string;
  field_updated: string;
  old_value: any;
  new_value: any;
  cascade_operations_needed: string[];
  timestamp: string;
}

export interface ListingCascadeResult {
  success: boolean;
  entity: string;
  updated_count: number;
  errors?: string[];
}
