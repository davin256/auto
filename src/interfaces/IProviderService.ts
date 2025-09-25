import {
  ApiResponse,
  ProviderAvailability,
  AvailabilityUpdate,
  CalendarData,
  CompetitorAnalysis,
  BusinessRecommendations,
  ExportData,
} from '@/src/types/models';

// Provider-related types
export interface ProviderProfile {
  id: string;
  user_id: string;
  business_name: string;
  business_type?: string;
  description?: string;
  phone_number?: string;
  address?: string;
  city?: string;
  verification_status: 'pending' | 'approved' | 'rejected' | 'suspended';
  rating: number;
  total_reviews: number;
  service_areas: string[];
  business_hours?: {
    [day: string]: { open: string; close: string; closed: boolean };
  };
  website?: string;
  social_links?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  specialties: string[];
  certifications: string[];
  verification_documents: string[];
  avatar_url?: string;
  cover_image_url?: string;
  created_at: string;
  updated_at: string;
  
  // Joined data
  user?: any; // User
  subscription?: any; // ProviderSubscription
  listings?: any[]; // Listing[]
  reviews?: any[]; // Review[]
}

export interface CreateProviderRequest {
  business_name: string;
  business_type?: string;
  description?: string;
  phone_number?: string;
  address?: string;
  city?: string;
  service_areas?: string[];
  business_hours?: Record<string, { open: string; close: string; closed: boolean }>;
  website?: string;
  social_links?: Record<string, string>;
  specialties?: string[];
  certifications?: string[];
}

export interface UpdateProviderRequest extends Partial<CreateProviderRequest> {
  avatar_url?: string | null;
  cover_image_url?: string | null;
  verification_documents?: string[];
}

export interface ProviderCascadeOptions {
  updateListings?: boolean;
  updateSubscription?: boolean;
  updateReviews?: boolean;
  updateUser?: boolean;
  notifyClients?: boolean;
  refreshAnalytics?: boolean;
}

export interface ProviderAnalytics {
  total_views: number;
  total_contacts: number;
  total_listings: number;
  active_listings: number;
  total_bookings: number;
  completed_bookings: number;
  average_rating: number;
  total_reviews: number;
  monthly_revenue: number;
  conversion_rate: number;
  popular_services: Array<{
    service_name: string;
    booking_count: number;
    revenue: number;
  }>;
  performance_metrics: {
    response_time_hours: number;
    completion_rate: number;
    repeat_customer_rate: number;
    cancellation_rate: number;
  };
  geographic_performance: Array<{
    city: string;
    bookings: number;
    revenue: number;
  }>;
}

export interface VerificationRequest {
  provider_id: string;
  documents: string[];
  business_registration?: string;
  insurance_certificate?: string;
  professional_license?: string;
  additional_notes?: string;
}

export interface ProviderSearchFilters {
  service_type?: string;
  location?: string;
  city?: string;
  rating_min?: number;
  verified_only?: boolean;
  available_now?: boolean;
  price_range?: [number, number];
  specialties?: string[];
  radius_km?: number;
  coordinates?: [number, number];
}

export interface IProviderService {
  // Basic CRUD Operations
  createProviderProfile(userId: string, data: CreateProviderRequest): Promise<ApiResponse<ProviderProfile>>;
  getProviderProfile(providerId: string): Promise<ApiResponse<ProviderProfile>>;
  getProviderByUserId(userId: string): Promise<ApiResponse<ProviderProfile>>;
  updateProviderProfile(providerId: string, updates: UpdateProviderRequest, cascadeOptions?: ProviderCascadeOptions): Promise<ApiResponse<ProviderProfile>>;
  deleteProviderProfile(providerId: string): Promise<ApiResponse<void>>;
  
  // Profile Management with Cascades
  updateProviderWithCascades(providerId: string, updates: UpdateProviderRequest, cascadeOptions: ProviderCascadeOptions): Promise<ApiResponse<ProviderProfile>>;
  
  // Verification Management
  requestVerification(providerId: string, request: VerificationRequest): Promise<ApiResponse<void>>;
  updateVerificationStatus(providerId: string, status: 'pending' | 'approved' | 'rejected' | 'suspended', reason?: string): Promise<ApiResponse<ProviderProfile>>;
  getVerificationRequests(status?: string): Promise<ApiResponse<Array<ProviderProfile & { verification_request: VerificationRequest }>>>;
  
  // Business Profile Features
  updateBusinessHours(providerId: string, hours: ProviderProfile['business_hours']): Promise<ApiResponse<ProviderProfile>>;
  updateServiceAreas(providerId: string, areas: string[]): Promise<ApiResponse<ProviderProfile>>;
  updateSpecialties(providerId: string, specialties: string[]): Promise<ApiResponse<ProviderProfile>>;
  updateSocialLinks(providerId: string, links: ProviderProfile['social_links']): Promise<ApiResponse<ProviderProfile>>;
  
  // Media Management
  updateAvatar(providerId: string, avatarFile: File | string): Promise<ApiResponse<{ avatar_url: string }>>;
  updateCoverImage(providerId: string, imageFile: File | string): Promise<ApiResponse<{ cover_image_url: string }>>;
  deleteAvatar(providerId: string): Promise<ApiResponse<void>>;
  deleteCoverImage(providerId: string): Promise<ApiResponse<void>>;
  
  // Search and Discovery
  searchProviders(query?: string, filters?: ProviderSearchFilters): Promise<ApiResponse<ProviderProfile[]>>;
  getProvidersByLocation(coordinates: [number, number], radiusKm: number): Promise<ApiResponse<ProviderProfile[]>>;
  getFeaturedProviders(limit?: number): Promise<ApiResponse<ProviderProfile[]>>;
  getTopRatedProviders(limit?: number): Promise<ApiResponse<ProviderProfile[]>>;
  getRecentlyJoinedProviders(limit?: number): Promise<ApiResponse<ProviderProfile[]>>;
  
  // Analytics and Performance
  getProviderAnalytics(providerId: string, dateRange?: { start: string; end: string }): Promise<ApiResponse<ProviderAnalytics>>;
  getPerformanceMetrics(providerId: string): Promise<ApiResponse<ProviderAnalytics['performance_metrics']>>;
  getRevenueAnalytics(providerId: string, period: 'daily' | 'weekly' | 'monthly' | 'yearly'): Promise<ApiResponse<{
    period: string;
    revenue: number;
    bookings: number;
    average_order_value: number;
  }[]>>;
  
  // Rating and Review Management
  updateProviderRating(providerId: string): Promise<ApiResponse<{ rating: number; total_reviews: number }>>;
  getProviderReviews(providerId: string, limit?: number, offset?: number): Promise<ApiResponse<any[]>>; // Review[]
  respondToReview(providerId: string, reviewId: string, response: string): Promise<ApiResponse<any>>; // Review
  
  // Listing Management Integration
  getProviderListings(providerId: string, status?: string): Promise<ApiResponse<any[]>>; // Listing[]
  updateListingVisibility(providerId: string, listingId: string, visible: boolean): Promise<ApiResponse<void>>;
  
  // Subscription Integration
  getProviderSubscription(providerId: string): Promise<ApiResponse<any>>; // ProviderSubscription
  checkSubscriptionFeatures(providerId: string): Promise<ApiResponse<{
    can_create_listings: boolean;
    listing_limit: number;
    current_listings: number;
    can_boost_listings: boolean;
    boost_credits: number;
    analytics_access: boolean;
    priority_support: boolean;
  }>>;
  
  // Client Relationship Management
  getProviderClients(providerId: string): Promise<ApiResponse<Array<{
    client_id: string;
    client_name: string;
    total_bookings: number;
    total_spent: number;
    last_booking: string;
    relationship_score: number;
  }>>>;
  
  // Cascade Operations
  cascadeBusinessNameUpdate(providerId: string, newName: string): Promise<ApiResponse<{
    updated_listings: number;
    updated_reviews: number;
    updated_bookings: number;
  }>>;
  
  cascadeContactInfoUpdate(providerId: string, phone?: string, email?: string): Promise<ApiResponse<{
    updated_user_profile: boolean;
    updated_listings: number;
    updated_bookings: number;
  }>>;
  
  cascadeLocationUpdate(providerId: string, address?: string, city?: string, serviceAreas?: string[]): Promise<ApiResponse<{
    updated_listings: number;
    updated_search_index: boolean;
  }>>;
  
  cascadeVerificationStatusUpdate(providerId: string, status: string): Promise<ApiResponse<{
    updated_listings: number;
    updated_user_verification: boolean;
    notification_sent: boolean;
  }>>;
  
  // Status Management
  suspendProvider(providerId: string, reason: string): Promise<ApiResponse<ProviderProfile>>;
  unsuspendProvider(providerId: string): Promise<ApiResponse<ProviderProfile>>;
  deactivateProvider(providerId: string): Promise<ApiResponse<void>>;
  reactivateProvider(providerId: string): Promise<ApiResponse<ProviderProfile>>;
  
  // Bulk Operations (Admin)
  bulkUpdateProviders(providerIds: string[], updates: Partial<UpdateProviderRequest>): Promise<ApiResponse<{
    successful_updates: number;
    failed_updates: number;
    errors: Array<{ provider_id: string; error: string }>;
  }>>;
  
  bulkVerifyProviders(providerIds: string[], status: 'approved' | 'rejected', reason?: string): Promise<ApiResponse<{
    successful_verifications: number;
    failed_verifications: number;
    errors: Array<{ provider_id: string; error: string }>;
  }>>;
  
  // Notification and Communication
  notifyProvider(providerId: string, type: string, message: string, actionUrl?: string): Promise<ApiResponse<void>>;
  notifyProviderClients(providerId: string, message: string, clientIds?: string[]): Promise<ApiResponse<{
    notifications_sent: number;
    failed_notifications: number;
  }>>;
  
  // Validation
  validateProviderUpdate(providerId: string, updates: UpdateProviderRequest): Promise<ApiResponse<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  }>>;
  
  validateBusinessHours(hours: ProviderProfile['business_hours']): Promise<ApiResponse<{
    valid: boolean;
    errors: string[];
  }>>;
  
  // Data Export
  exportProviderData(providerId: string): Promise<ApiResponse<{
    provider_data: any;
    download_url: string;
    expires_at: string;
  }>>;

  // Availability Management (Phase 3)
  getProviderAvailability(providerId: string): Promise<ApiResponse<ProviderAvailability>>;
  updateAvailability(providerId: string, availability: AvailabilityUpdate): Promise<ApiResponse<void>>;
  getProviderCalendar(providerId: string, month: string): Promise<ApiResponse<CalendarData>>;
  setVacationMode(providerId: string, dates: { start: string; end: string }, reason?: string): Promise<ApiResponse<void>>;
  getProviderCompetitors(providerId: string): Promise<ApiResponse<CompetitorAnalysis>>;
  getProviderRecommendations(providerId: string): Promise<ApiResponse<BusinessRecommendations>>;
  exportProviderPerformanceReport(providerId: string): Promise<ApiResponse<ExportData>>;
}

// Event types for cascade operations
export interface ProviderUpdateEvent {
  provider_id: string;
  field_updated: string;
  old_value: any;
  new_value: any;
  cascade_operations_needed: string[];
  timestamp: string;
}

export interface ProviderCascadeResult {
  success: boolean;
  entity: string;
  updated_count: number;
  errors?: string[];
}
