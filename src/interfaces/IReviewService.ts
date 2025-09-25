import { ApiResponse } from '@/src/types/models';

// Review-related types
export interface Review {
  id: string;
  listing_id: string;
  provider_id: string;
  customer_id: string;
  booking_id?: string;
  rating: number;
  comment?: string;
  aspects: {
    quality: number;
    communication: number;
    timeliness: number;
    value: number;
  };
  helpful_votes: number;
  status: 'pending' | 'approved' | 'flagged' | 'rejected' | 'hidden';
  provider_response?: {
    response: string;
    responded_at: string;
    edited_at?: string;
  };
  media_urls?: string[];
  is_verified: boolean;
  flagged_reason?: string;
  created_at: string;
  updated_at: string;
  
  // Joined data
  customer?: any; // User
  provider?: any; // ProviderProfile
  listing?: any; // Listing
  booking?: any; // Booking
  helpful_voters?: string[]; // User IDs who voted helpful
}

export interface CreateReviewRequest {
  listing_id: string;
  booking_id?: string;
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
  media_urls?: string[];
}

export interface UpdateReviewRequest {
  rating?: number;
  comment?: string;
  aspects?: {
    quality?: number;
    communication?: number;
    timeliness?: number;
    value?: number;
  };
  media_urls?: string[];
}

export interface ReviewCascadeOptions {
  updateProviderRating?: boolean;
  updateListingRating?: boolean;
  updateProviderAnalytics?: boolean;
  updateListingAnalytics?: boolean;
  notifyProvider?: boolean;
  notifyCustomer?: boolean;
  updateSearchIndex?: boolean;
}

export interface ReviewSearchFilters {
  listing_id?: string;
  provider_id?: string;
  customer_id?: string;
  booking_id?: string;
  rating_min?: number;
  rating_max?: number;
  status?: string | string[];
  has_response?: boolean;
  is_verified?: boolean;
  created_after?: string;
  created_before?: string;
  sort_by?: 'created_at' | 'updated_at' | 'rating' | 'helpful_votes';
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

export interface RatingAggregation {
  total_reviews: number;
  average_rating: number;
  weighted_rating: number; // Algorithm-adjusted rating
  rating_distribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  aspect_averages: {
    quality: number;
    communication: number;
    timeliness: number;
    value: number;
  };
  confidence_score: number; // 0-100, based on review count and recency
  trend_analysis: {
    last_30_days: {
      count: number;
      average_rating: number;
      trend: 'improving' | 'declining' | 'stable';
    };
    last_90_days: {
      count: number;
      average_rating: number;
      trend: 'improving' | 'declining' | 'stable';
    };
  };
  review_velocity: number; // Reviews per month
}

export interface ReviewAnalytics {
  total_reviews: number;
  approved_reviews: number;
  pending_reviews: number;
  flagged_reviews: number;
  average_rating: number;
  rating_breakdown: RatingAggregation['rating_distribution'];
  response_metrics: {
    total_responses: number;
    response_rate: number;
    average_response_time_hours: number;
    median_response_time_hours: number;
  };
  engagement_metrics: {
    total_helpful_votes: number;
    average_helpful_votes_per_review: number;
    most_helpful_reviews: Array<{
      review_id: string;
      helpful_votes: number;
      rating: number;
      comment_preview: string;
    }>;
  };
  sentiment_analysis: {
    positive_reviews: number;
    neutral_reviews: number;
    negative_reviews: number;
    common_positive_keywords: string[];
    common_negative_keywords: string[];
    improvement_suggestions: string[];
  };
  temporal_patterns: Array<{
    period: string; // YYYY-MM format
    review_count: number;
    average_rating: number;
    response_rate: number;
  }>;
}

export interface ReviewModerationAction {
  review_id: string;
  action: 'approve' | 'reject' | 'flag' | 'unflag' | 'hide' | 'unhide';
  reason?: string;
  moderator_id: string;
  notes?: string;
}

export interface ReviewReport {
  id: string;
  review_id: string;
  reported_by: string;
  reason: 'spam' | 'inappropriate' | 'fake' | 'harassment' | 'other';
  description?: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  created_at: string;
  resolved_at?: string;
  resolution_notes?: string;
}

export interface ReviewTemplate {
  id: string;
  provider_id: string;
  name: string;
  template: string;
  use_case: 'positive' | 'negative' | 'neutral' | 'apology' | 'thank_you';
  variables: string[]; // Template variables like {customer_name}
  usage_count: number;
  last_used_at?: string;
  created_at: string;
}

export interface ReviewInsights {
  strengths: Array<{
    category: string;
    mentions: number;
    sentiment_score: number;
    keywords: string[];
  }>;
  improvement_areas: Array<{
    category: string;
    mentions: number;
    impact_score: number;
    suggested_actions: string[];
  }>;
  competitor_analysis: {
    your_rating: number;
    industry_average: number;
    percentile_rank: number;
    top_competitors: Array<{
      name: string;
      rating: number;
      review_count: number;
    }>;
  };
  review_quality_score: number; // 0-100, based on review authenticity indicators
  engagement_opportunities: string[];
  risk_factors: Array<{
    factor: string;
    severity: 'low' | 'medium' | 'high';
    recommendation: string;
  }>;
}

export interface IReviewService {
  // Basic CRUD Operations
  createReview(data: CreateReviewRequest, cascadeOptions?: ReviewCascadeOptions): Promise<ApiResponse<Review>>;
  getReview(reviewId: string): Promise<ApiResponse<Review>>;
  updateReview(reviewId: string, updates: UpdateReviewRequest, cascadeOptions?: ReviewCascadeOptions): Promise<ApiResponse<Review>>;
  deleteReview(reviewId: string, soft?: boolean): Promise<ApiResponse<void>>;
  
  // Enhanced Read Operations
  getReviewById(reviewId: string, includeRelations?: string[]): Promise<ApiResponse<Review>>;
  getListingReviews(listingId: string, filters?: Partial<ReviewSearchFilters>, page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Review>>>;
  getProviderReviews(providerId: string, filters?: Partial<ReviewSearchFilters>, page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Review>>>;
  getCustomerReviews(customerId: string, type: 'given' | 'received', page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Review>>>;
  
  // Advanced Search and Discovery
  searchReviews(filters: ReviewSearchFilters, page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Review>>>;
  getFeaturedReviews(entityType: 'provider' | 'listing', entityId: string, limit?: number): Promise<ApiResponse<Review[]>>;
  getRecentReviews(providerId?: string, limit?: number): Promise<ApiResponse<Review[]>>;
  getTopReviews(entityType: 'provider' | 'listing', entityId: string, sortBy: 'rating' | 'helpful_votes' | 'recent', limit?: number): Promise<ApiResponse<Review[]>>;
  
  // Provider Response Management
  addProviderResponse(reviewId: string, providerId: string, response: string): Promise<ApiResponse<Review>>;
  updateProviderResponse(reviewId: string, providerId: string, response: string): Promise<ApiResponse<Review>>;
  deleteProviderResponse(reviewId: string, providerId: string): Promise<ApiResponse<Review>>;
  
  // Rating Aggregation and Analytics
  calculateRatingAggregation(entityType: 'provider' | 'listing', entityId: string, forceRefresh?: boolean): Promise<ApiResponse<RatingAggregation>>;
  updateEntityRatings(entityType: 'provider' | 'listing', entityId: string): Promise<ApiResponse<{
    previous_rating: number;
    new_rating: number;
    total_reviews: number;
  }>>;
  getReviewAnalytics(entityType: 'provider' | 'listing', entityId: string, dateRange?: { start: string; end: string }): Promise<ApiResponse<ReviewAnalytics>>;
  
  // Cascade Rating Updates
  cascadeReviewCreate(reviewId: string): Promise<ApiResponse<{
    provider_rating_updated: boolean;
    listing_rating_updated: boolean;
    analytics_refreshed: boolean;
    notifications_sent: number;
  }>>;
  
  cascadeReviewUpdate(reviewId: string, oldRating: number, newRating: number): Promise<ApiResponse<{
    provider_rating_updated: boolean;
    listing_rating_updated: boolean;
    analytics_refreshed: boolean;
  }>>;
  
  cascadeReviewDelete(reviewId: string, reviewData: { provider_id: string; listing_id: string; rating: number }): Promise<ApiResponse<{
    provider_rating_updated: boolean;
    listing_rating_updated: boolean;
    analytics_refreshed: boolean;
  }>>;
  
  // Helpful Votes and Engagement
  voteReviewHelpful(reviewId: string, voterId: string): Promise<ApiResponse<{ helpful_votes: number; user_voted: boolean }>>;
  removeHelpfulVote(reviewId: string, voterId: string): Promise<ApiResponse<{ helpful_votes: number; user_voted: boolean }>>;
  getHelpfulVotes(reviewId: string): Promise<ApiResponse<{ count: number; voter_ids: string[] }>>;
  
  // Review Verification and Eligibility
  verifyReviewEligibility(customerId: string, listingId: string, bookingId?: string): Promise<ApiResponse<{
    can_review: boolean;
    reason?: string;
    existing_review_id?: string;
    booking_verified: boolean;
  }>>;
  
  markReviewVerified(reviewId: string, verificationMethod: 'booking_verified' | 'manual_verification' | 'photo_verification'): Promise<ApiResponse<Review>>;
  
  // Review Moderation
  reportReview(reviewId: string, reportedBy: string, reason: ReviewReport['reason'], description?: string): Promise<ApiResponse<ReviewReport>>;
  moderateReview(reviewId: string, action: ReviewModerationAction['action'], moderatorId: string, reason?: string, notes?: string): Promise<ApiResponse<Review>>;
  getReportedReviews(status?: ReviewReport['status']): Promise<ApiResponse<Array<Review & { reports: ReviewReport[] }>>>;
  getPendingReviews(page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Review>>>;
  
  // Review Templates and AI Assistance
  createResponseTemplate(providerId: string, template: Omit<ReviewTemplate, 'id' | 'provider_id' | 'usage_count' | 'last_used_at' | 'created_at'>): Promise<ApiResponse<ReviewTemplate>>;
  getResponseTemplates(providerId: string, useCase?: ReviewTemplate['use_case']): Promise<ApiResponse<ReviewTemplate[]>>;
  updateResponseTemplate(templateId: string, updates: Partial<Omit<ReviewTemplate, 'id' | 'provider_id' | 'created_at'>>): Promise<ApiResponse<ReviewTemplate>>;
  deleteResponseTemplate(templateId: string): Promise<ApiResponse<void>>;
  
  getSuggestedResponse(reviewId: string, responseStyle?: 'professional' | 'friendly' | 'apologetic' | 'grateful'): Promise<ApiResponse<{
    suggested_response: string;
    tone: string;
    key_points: string[];
    template_used?: string;
  }>>;
  
  // Review Insights and Intelligence
  getReviewInsights(entityType: 'provider' | 'listing', entityId: string, period?: 'last_30_days' | 'last_90_days' | 'last_year' | 'all_time'): Promise<ApiResponse<ReviewInsights>>;
  
  analyzeSentiment(reviewId: string): Promise<ApiResponse<{
    overall_sentiment: 'positive' | 'negative' | 'neutral';
    confidence_score: number;
    aspect_sentiments: {
      quality: 'positive' | 'negative' | 'neutral';
      communication: 'positive' | 'negative' | 'neutral';
      timeliness: 'positive' | 'negative' | 'neutral';
      value: 'positive' | 'negative' | 'neutral';
    };
    keywords: Array<{ word: string; sentiment: string; confidence: number }>;
  }>>;
  
  extractKeywords(text: string, maxKeywords?: number): Promise<ApiResponse<Array<{ word: string; frequency: number; relevance: number }>>>;
  
  // Review Automation and Reminders
  sendReviewReminders(bookingIds: string[], delayHours?: number): Promise<ApiResponse<{ sent: number; failed: number; scheduled: number }>>;
  scheduleReviewReminder(bookingId: string, sendAt: string): Promise<ApiResponse<{ reminder_id: string }>>;
  cancelReviewReminder(reminderId: string): Promise<ApiResponse<void>>;
  
  // Response Rate and Performance Tracking
  getResponseMetrics(providerId: string, dateRange?: { start: string; end: string }): Promise<ApiResponse<{
    total_reviews: number;
    responded_reviews: number;
    response_rate: number;
    average_response_time_hours: number;
    median_response_time_hours: number;
    response_quality_score: number;
  }>>;
  
  trackResponsePerformance(providerId: string): Promise<ApiResponse<{
    recent_response_rate: number;
    response_time_trend: 'improving' | 'declining' | 'stable';
    engagement_score: number;
    recommendations: string[];
  }>>;
  
  // Bulk Operations
  bulkModerateReviews(reviewIds: string[], action: ReviewModerationAction['action'], moderatorId: string, reason?: string): Promise<ApiResponse<{
    successful_actions: number;
    failed_actions: number;
    errors: Array<{ review_id: string; error: string }>;
  }>>;
  
  bulkUpdateReviews(reviewIds: string[], updates: Partial<UpdateReviewRequest>): Promise<ApiResponse<{
    successful_updates: number;
    failed_updates: number;
    errors: Array<{ review_id: string; error: string }>;
  }>>;
  
  // Integration and Synchronization
  syncReviewsWithExternalPlatforms(providerId: string, platforms: string[]): Promise<ApiResponse<{
    synced_reviews: number;
    platforms_synced: string[];
    sync_errors: Array<{ platform: string; error: string }>;
  }>>;
  
  importReviewsFromExternalSource(providerId: string, source: string, reviewData: any[]): Promise<ApiResponse<{
    imported_reviews: number;
    skipped_reviews: number;
    validation_errors: string[];
  }>>;
  
  // Data Export and Reporting
  exportReviews(entityType: 'provider' | 'listing' | 'customer', entityId: string, format: 'csv' | 'pdf' | 'json', filters?: Partial<ReviewSearchFilters>): Promise<ApiResponse<{
    download_url: string;
    expires_at: string;
    record_count: number;
  }>>;
  
  generateReviewReport(providerId: string, reportType: 'summary' | 'detailed' | 'insights', dateRange?: { start: string; end: string }): Promise<ApiResponse<{
    report_url: string;
    expires_at: string;
    report_data: any;
  }>>;
  
  // Validation and Business Rules
  validateReview(reviewData: CreateReviewRequest | UpdateReviewRequest, customerId?: string): Promise<ApiResponse<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  }>>;
  
  checkReviewPolicy(customerId: string, providerId: string, listingId: string): Promise<ApiResponse<{
    can_review: boolean;
    policy_violations: string[];
    cooling_period?: { remaining_hours: number; reason: string };
  }>>;
  
  validateResponseTemplate(template: string): Promise<ApiResponse<{
    valid: boolean;
    errors: string[];
    suggestions: string[];
  }>>;
  
  // Review Quality and Authenticity
  analyzeReviewAuthenticity(reviewId: string): Promise<ApiResponse<{
    authenticity_score: number; // 0-100
    risk_factors: string[];
    verification_status: 'authentic' | 'suspicious' | 'likely_fake';
    recommended_action: 'approve' | 'investigate' | 'reject';
  }>>;
  
  calculateReviewQualityScore(reviewId: string): Promise<ApiResponse<{
    quality_score: number; // 0-100
    factors: {
      length_score: number;
      detail_score: number;
      helpfulness_score: number;
      authenticity_score: number;
    };
    improvement_suggestions: string[];
  }>>;
}

// Event types for cascade operations
export interface ReviewUpdateEvent {
  review_id: string;
  field_updated: string;
  old_value: any;
  new_value: any;
  cascade_operations_needed: string[];
  timestamp: string;
}

export interface ReviewCascadeResult {
  success: boolean;
  entity: string;
  updated_count: number;
  errors?: string[];
}
