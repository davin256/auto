import { 
  IReviewService,
  Review,
  CreateReviewRequest,
  UpdateReviewRequest,
  ReviewCascadeOptions,
  ReviewSearchFilters,
  PaginatedResponse,
  RatingAggregation,
  ReviewAnalytics,
  ReviewModerationAction,
  ReviewReport,
  ReviewTemplate,
  ReviewInsights
} from '@/src/interfaces/IReviewService';
import { ApiResponse } from '@/src/types/models';
import { supabase } from '@/src/services/supabase';
import { NotificationService } from '@/src/services/notificationService';
import { ImageUploadService } from '@/src/services/imageUploadService';

export class ReviewService implements IReviewService {
  private notificationService: NotificationService;
  private imageUploadService: ImageUploadService;

  constructor() {
    this.notificationService = new NotificationService();
    this.imageUploadService = new ImageUploadService();
  }

  // Basic CRUD Operations
  async createReview(data: CreateReviewRequest, cascadeOptions?: ReviewCascadeOptions): Promise<ApiResponse<Review>> {
    try {
      console.log('[ReviewService] createReview begin', {
        listingId: data.listing_id,
        providerId: data.provider_id,
        bookingId: data.booking_id,
        customerId: data.customer_id,
        rating: data.rating,
      });
      // Validate review eligibility first
      const eligibility = await this.verifyReviewEligibility(data.customer_id, data.listing_id, data.booking_id);
      if (!eligibility.success || !eligibility.data?.can_review) {
        return {
          success: false,
          error: eligibility.data?.reason || 'Review not allowed'
        };
      }

      // Insert review
      const { data: review, error } = await supabase
        .from('reviews')
        .insert({
          ...data,
          status: 'pending', // Reviews start as pending for moderation
          helpful_votes: 0,
          is_verified: !!data.booking_id, // Auto-verify if from booking
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*),
          booking:bookings!booking_id(*)
        `)
        .single();

      if (error) throw error;
      console.log('[ReviewService] createReview inserted', { id: review?.id });

      // Execute cascade operations
      if (cascadeOptions && review) {
        console.log('[ReviewService] createReview cascade start', { id: review.id });
        await this.cascadeReviewCreate(review.id);
        console.log('[ReviewService] createReview cascade done', { id: review.id });
      }

      return {
        success: true,
        data: review,
        message: 'Review created successfully'
      };
    } catch (error: any) {
      console.error('[ReviewService] createReview failed', error);
      return {
        success: false,
        error: `Failed to create review: ${error.message}`
      };
    }
  }

  async getReview(reviewId: string): Promise<ApiResponse<Review>> {
    try {
      console.log('[ReviewService] getReview', { reviewId });
      const { data: review, error } = await supabase
        .from('reviews')
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*),
          booking:bookings!booking_id(*)
        `)
        .eq('id', reviewId)
        .single();

      if (error) throw error;
      console.log('[ReviewService] getReview ok', { reviewId });

      return {
        success: true,
        data: review
      };
    } catch (error: any) {
      console.error('[ReviewService] getReview failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to get review: ${error.message}`
      };
    }
  }

  async updateReview(reviewId: string, updates: UpdateReviewRequest, cascadeOptions?: ReviewCascadeOptions): Promise<ApiResponse<Review>> {
    try {
      console.log('[ReviewService] updateReview begin', { reviewId, rating: updates.rating });
      // Get original review for cascade operations
      const originalResult = await this.getReview(reviewId);
      if (!originalResult.success || !originalResult.data) {
        const msg = typeof originalResult.error === 'string' ? originalResult.error : originalResult.error?.message || 'Original review not found';
        return { success: false, error: msg };
      }

      const originalReview = originalResult.data;
      const oldRating = originalReview.rating;

      const { data: review, error } = await supabase
        .from('reviews')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', reviewId)
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*),
          booking:bookings!booking_id(*)
        `)
        .single();

      if (error) throw error;
      console.log('[ReviewService] updateReview updated', { reviewId });

      // Execute cascade operations if rating changed
      if (cascadeOptions && updates.rating && updates.rating !== oldRating) {
        console.log('[ReviewService] updateReview cascade rating change', { reviewId, oldRating, newRating: updates.rating });
        await this.cascadeReviewUpdate(reviewId, oldRating, updates.rating);
      }

      return {
        success: true,
        data: review,
        message: 'Review updated successfully'
      };
    } catch (error: any) {
      console.error('[ReviewService] updateReview failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to update review: ${error.message}`
      };
    }
  }

  async deleteReview(reviewId: string, soft = true): Promise<ApiResponse<void>> {
    try {
      console.log('[ReviewService] deleteReview begin', { reviewId, soft });
      // Get review data for cascade operations
      const reviewResult = await this.getReview(reviewId);
      if (!reviewResult.success || !reviewResult.data) {
        const msg = typeof reviewResult.error === 'string' ? reviewResult.error : reviewResult.error?.message || 'Review not found';
        return { success: false, error: msg };
      }

      const reviewData = {
        provider_id: reviewResult.data.provider_id,
        listing_id: reviewResult.data.listing_id,
        rating: reviewResult.data.rating
      };

      if (soft) {
        await supabase
          .from('reviews')
          .update({ 
            status: 'hidden',
            updated_at: new Date().toISOString()
          })
          .eq('id', reviewId);
      } else {
        const { error } = await supabase
          .from('reviews')
          .delete()
          .eq('id', reviewId);

        if (error) throw error;
      }

      // Execute cascade operations
      console.log('[ReviewService] deleteReview cascade start', { reviewId });
      await this.cascadeReviewDelete(reviewId, reviewData);
      console.log('[ReviewService] deleteReview cascade done', { reviewId });

      return {
        success: true,
        message: 'Review deleted successfully'
      };
    } catch (error: any) {
      console.error('[ReviewService] deleteReview failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to delete review: ${error.message}`
      };
    }
  }

  // Enhanced Read Operations
  async getReviewById(reviewId: string, includeRelations?: string[]): Promise<ApiResponse<Review>> {
    console.log('[ReviewService] getReviewById', { reviewId, includeRelations });
    return this.getReview(reviewId);
  }

  async getListingReviews(listingId: string, filters?: Partial<ReviewSearchFilters>, page = 1, limit = 10): Promise<ApiResponse<PaginatedResponse<Review>>> {
    try {
      let query = supabase
        .from('reviews')
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*)
        `, { count: 'exact' })
        .eq('listing_id', listingId)
        .eq('status', 'approved');

      // Apply filters
      if (filters?.rating_min) query = query.gte('rating', filters.rating_min);
      if (filters?.rating_max) query = query.lte('rating', filters.rating_max);
      if (filters?.is_verified !== undefined) query = query.eq('is_verified', filters.is_verified);
      if (filters?.has_response !== undefined) {
        if (filters.has_response) {
          query = query.not('provider_response', 'is', null);
        } else {
          query = query.is('provider_response', null);
        }
      }

      // Apply sorting
      const sortBy = filters?.sort_by || 'created_at';
      const sortOrder = filters?.sort_order || 'desc';
      query = query.order(sortBy, { ascending: sortOrder === 'asc' });

      // Apply pagination
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data: reviews, error, count } = await query;
      if (error) throw error;

      return {
        success: true,
        data: {
          data: reviews || [],
          total_count: count || 0,
          page,
          per_page: limit,
          total_pages: Math.ceil((count || 0) / limit),
          has_next_page: page * limit < (count || 0),
          has_prev_page: page > 1
        }
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to get listing reviews: ${error.message}`
      };
    }
  }

  async getProviderReviews(providerId: string, filters?: Partial<ReviewSearchFilters>, page = 1, limit = 10): Promise<ApiResponse<PaginatedResponse<Review>>> {
    try {
      let query = supabase
        .from('reviews')
        .select(`
          *,
          customer:users!customer_id(*),
          listing:listings!listing_id(*)
        `, { count: 'exact' })
        .eq('provider_id', providerId)
        .eq('status', 'approved');

      // Apply filters (similar to listing reviews)
      if (filters?.rating_min) query = query.gte('rating', filters.rating_min);
      if (filters?.rating_max) query = query.lte('rating', filters.rating_max);

      // Apply sorting and pagination
      const sortBy = filters?.sort_by || 'created_at';
      const sortOrder = filters?.sort_order || 'desc';
      query = query.order(sortBy, { ascending: sortOrder === 'asc' });

      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data: reviews, error, count } = await query;
      if (error) throw error;

      return {
        success: true,
        data: {
          data: reviews || [],
          total_count: count || 0,
          page,
          per_page: limit,
          total_pages: Math.ceil((count || 0) / limit),
          has_next_page: page * limit < (count || 0),
          has_prev_page: page > 1
        }
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to get provider reviews: ${error.message}`
      };
    }
  }

  async getCustomerReviews(customerId: string, type: 'given' | 'received', page = 1, limit = 10): Promise<ApiResponse<PaginatedResponse<Review>>> {
    try {
      const field = type === 'given' ? 'customer_id' : 'provider_id';
      
      let query = supabase
        .from('reviews')
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*)
        `, { count: 'exact' })
        .eq(field, customerId)
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data: reviews, error, count } = await query;
      if (error) throw error;

      return {
        success: true,
        data: {
          data: reviews || [],
          total_count: count || 0,
          page,
          per_page: limit,
          total_pages: Math.ceil((count || 0) / limit),
          has_next_page: page * limit < (count || 0),
          has_prev_page: page > 1
        }
      };
    } catch (error: any) {
      return {
        success: false,
        error: `Failed to get customer reviews: ${error.message}`
      };
    }
  }

  // Rating Aggregation and Analytics
  async calculateRatingAggregation(entityType: 'provider' | 'listing', entityId: string, forceRefresh = false): Promise<ApiResponse<RatingAggregation>> {
    try {
      console.log('[ReviewService] calculateRatingAggregation begin', { entityType, entityId, forceRefresh });
      const field = entityType === 'provider' ? 'provider_id' : 'listing_id';
      
      const { data: rows, error } = await supabase
        .from('reviews')
        .select('rating, aspects, created_at')
        .eq(field, entityId)
        .eq('status', 'approved');

      if (error) throw error;
      const reviews = (rows || []) as Array<{
        rating: number;
        created_at: string;
        aspects: { quality: number; communication: number; timeliness: number; value: number };
      }>;
      console.log('[ReviewService] calculateRatingAggregation data fetched', { count: reviews.length });

      if (reviews.length === 0) {
        return {
          success: true,
          data: {
            total_reviews: 0,
            average_rating: 0,
            weighted_rating: 0,
            rating_distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
            aspect_averages: { quality: 0, communication: 0, timeliness: 0, value: 0 },
            confidence_score: 0,
            trend_analysis: {
              last_30_days: { count: 0, average_rating: 0, trend: 'stable' },
              last_90_days: { count: 0, average_rating: 0, trend: 'stable' }
            },
            review_velocity: 0
          }
        };
      }

      // Calculate basic aggregations
      const totalReviews = reviews.length;
      const totalRating = reviews.reduce((sum: number, r) => sum + r.rating, 0);
      const averageRating = totalRating / totalReviews;

      // Calculate weighted rating (considering recency and volume)
      const now = new Date();
      const weighedSum = reviews.reduce((sum: number, r) => {
        const age = (now.getTime() - new Date(r.created_at).getTime()) / (1000 * 60 * 60 * 24); // days
        const weight = Math.max(0.1, 1 - (age / 365)); // Weight decreases over a year
        return sum + (r.rating * weight);
      }, 0);
      const totalWeight = reviews.reduce((sum: number, r) => {
        const age = (now.getTime() - new Date(r.created_at).getTime()) / (1000 * 60 * 60 * 24);
        return sum + Math.max(0.1, 1 - (age / 365));
      }, 0);
      const weightedRating = weighedSum / totalWeight;

      // Rating distribution
      const ratingDistribution: { 5: number; 4: number; 3: number; 2: number; 1: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      reviews.forEach((r) => { (ratingDistribution as any)[r.rating]++; });

      // Aspect averages
      const aspectTotals = reviews.reduce((totals: { quality: number; communication: number; timeliness: number; value: number }, r) => ({
        quality: totals.quality + r.aspects.quality,
        communication: totals.communication + r.aspects.communication,
        timeliness: totals.timeliness + r.aspects.timeliness,
        value: totals.value + r.aspects.value
      }), { quality: 0, communication: 0, timeliness: 0, value: 0 });

      const aspectAverages = {
        quality: aspectTotals.quality / totalReviews,
        communication: aspectTotals.communication / totalReviews,
        timeliness: aspectTotals.timeliness / totalReviews,
        value: aspectTotals.value / totalReviews
      };

      // Confidence score (based on review count and recency)
      const recentReviews = reviews.filter((r) => {
        const age = (now.getTime() - new Date(r.created_at).getTime()) / (1000 * 60 * 60 * 24);
        return age <= 90;
      }).length;
      const confidenceScore = Math.min(100, (totalReviews * 10) + (recentReviews * 5));

      // Trend analysis
      const last30Days = reviews.filter((r) => {
        const age = (now.getTime() - new Date(r.created_at).getTime()) / (1000 * 60 * 60 * 24);
        return age <= 30;
      });
      
      const last90Days = reviews.filter((r) => {
        const age = (now.getTime() - new Date(r.created_at).getTime()) / (1000 * 60 * 60 * 24);
        return age <= 90;
      });

      const trendAnalysis = {
        last_30_days: {
          count: last30Days.length,
          average_rating: last30Days.length > 0 ? last30Days.reduce((sum, r) => sum + r.rating, 0) / last30Days.length : 0,
          trend: this.calculateTrend(last30Days, reviews) as 'improving' | 'declining' | 'stable'
        },
        last_90_days: {
          count: last90Days.length,
          average_rating: last90Days.length > 0 ? last90Days.reduce((sum, r) => sum + r.rating, 0) / last90Days.length : 0,
          trend: this.calculateTrend(last90Days, reviews) as 'improving' | 'declining' | 'stable'
        }
      };

      // Review velocity (reviews per month)
      const oldestReview = new Date(Math.min(...reviews.map(r => new Date(r.created_at).getTime())));
      const monthsSinceFirst = Math.max(1, (now.getTime() - oldestReview.getTime()) / (1000 * 60 * 60 * 24 * 30));
      const reviewVelocity = totalReviews / monthsSinceFirst;

      return {
        success: true,
        data: {
          total_reviews: totalReviews,
          average_rating: Math.round(averageRating * 100) / 100,
          weighted_rating: Math.round(weightedRating * 100) / 100,
          rating_distribution: ratingDistribution,
          aspect_averages: {
            quality: Math.round(aspectAverages.quality * 100) / 100,
            communication: Math.round(aspectAverages.communication * 100) / 100,
            timeliness: Math.round(aspectAverages.timeliness * 100) / 100,
            value: Math.round(aspectAverages.value * 100) / 100
          },
          confidence_score: Math.round(confidenceScore),
          trend_analysis: trendAnalysis,
          review_velocity: Math.round(reviewVelocity * 100) / 100
        }
      };
    } catch (error: any) {
      console.error('[ReviewService] calculateRatingAggregation failed', { entityType, entityId, error });
      return {
        success: false,
        error: `Failed to calculate rating aggregation: ${error.message}`
      };
    }
  }

  async updateEntityRatings(entityType: 'provider' | 'listing', entityId: string): Promise<ApiResponse<{ previous_rating: number; new_rating: number; total_reviews: number }>> {
    try {
      console.log('[ReviewService] updateEntityRatings begin', { entityType, entityId });
      // Get current rating
      const table = entityType === 'provider' ? 'provider_profiles' : 'listings';
      const { data: entity, error: entityError } = await supabase
        .from(table)
        .select('rating, total_reviews')
        .eq('id', entityId)
        .single();

      if (entityError) throw entityError;

      const previousRating = entity?.rating || 0;

      // Calculate new aggregation
      const aggregation = await this.calculateRatingAggregation(entityType, entityId, true);
      if (!aggregation.success) {
        const msg = typeof aggregation.error === 'string' ? aggregation.error : aggregation.error?.message || 'Aggregation failed';
        return { success: false, error: msg };
      }

      const newRating = aggregation.data?.weighted_rating ?? 0;
      const totalReviews = aggregation.data?.total_reviews ?? 0;

      // Update entity rating
      const { error: updateError } = await supabase
        .from(table)
        .update({
          rating: newRating,
          total_reviews: totalReviews,
          updated_at: new Date().toISOString()
        })
        .eq('id', entityId);

      if (updateError) throw updateError;
      console.log('[ReviewService] updateEntityRatings updated', { entityType, entityId, newRating, totalReviews });

      return {
        success: true,
        data: {
          previous_rating: previousRating,
          new_rating: newRating,
          total_reviews: totalReviews
        }
      };
    } catch (error: any) {
      console.error('[ReviewService] updateEntityRatings failed', { entityType, entityId, error });
      return {
        success: false,
        error: `Failed to update entity ratings: ${error.message}`
      };
    }
  }

  // Cascade Rating Updates
  async cascadeReviewCreate(reviewId: string): Promise<ApiResponse<{ provider_rating_updated: boolean; listing_rating_updated: boolean; analytics_refreshed: boolean; notifications_sent: number }>> {
    try {
      console.log('[ReviewService] cascadeReviewCreate', { reviewId });
      const reviewResult = await this.getReview(reviewId);
      if (!reviewResult.success || !reviewResult.data) {
        const msg = typeof reviewResult.error === 'string' ? reviewResult.error : reviewResult.error?.message || 'Review not found';
        return { success: false, error: msg };
      }

      const review = reviewResult.data;
      if (!review) {
        return { success: false, error: 'Review not found' };
      }
      let notificationsSent = 0;

      // Update provider rating
      const providerUpdate = await this.updateEntityRatings('provider', review.provider_id);
      const providerRatingUpdated = providerUpdate.success;

      // Update listing rating  
      const listingUpdate = await this.updateEntityRatings('listing', review.listing_id);
      const listingRatingUpdated = listingUpdate.success;

      // Send notifications
      try {
        await this.notificationService.sendMarketplaceNotification(
          'provider_review_received',
          review.provider_id,
          { reviewId, rating: review.rating }
        );
        notificationsSent++;
      } catch (error) {
        console.error('Failed to send notification:', error);
      }

      return {
        success: true,
        data: {
          provider_rating_updated: providerRatingUpdated,
          listing_rating_updated: listingRatingUpdated,
          analytics_refreshed: true,
          notifications_sent: notificationsSent
        }
      };
    } catch (error: any) {
      console.error('[ReviewService] cascadeReviewCreate failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to cascade review creation: ${error.message}`
      };
    }
  }

  async cascadeReviewUpdate(reviewId: string, oldRating: number, newRating: number): Promise<ApiResponse<{ provider_rating_updated: boolean; listing_rating_updated: boolean; analytics_refreshed: boolean }>> {
    try {
      console.log('[ReviewService] cascadeReviewUpdate', { reviewId, oldRating, newRating });
      const reviewResult = await this.getReview(reviewId);
      if (!reviewResult.success || !reviewResult.data) {
        const msg = typeof reviewResult.error === 'string' ? reviewResult.error : reviewResult.error?.message || 'Review not found';
        return { success: false, error: msg };
      }

      const review = reviewResult.data;
      if (!review) {
        return { success: false, error: 'Review not found' };
      }

      // Update provider rating
      const providerUpdate = await this.updateEntityRatings('provider', review.provider_id);
      const providerRatingUpdated = providerUpdate.success;

      // Update listing rating
      const listingUpdate = await this.updateEntityRatings('listing', review.listing_id);
      const listingRatingUpdated = listingUpdate.success;

      return {
        success: true,
        data: {
          provider_rating_updated: providerRatingUpdated,
          listing_rating_updated: listingRatingUpdated,
          analytics_refreshed: true
        }
      };
    } catch (error: any) {
      console.error('[ReviewService] cascadeReviewUpdate failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to cascade review update: ${error.message}`
      };
    }
  }

  async cascadeReviewDelete(reviewId: string, reviewData: { provider_id: string; listing_id: string; rating: number }): Promise<ApiResponse<{ provider_rating_updated: boolean; listing_rating_updated: boolean; analytics_refreshed: boolean }>> {
    try {
      console.log('[ReviewService] cascadeReviewDelete', { reviewId });
      // Update provider rating
      const providerUpdate = await this.updateEntityRatings('provider', reviewData.provider_id);
      const providerRatingUpdated = providerUpdate.success;

      // Update listing rating
      const listingUpdate = await this.updateEntityRatings('listing', reviewData.listing_id);
      const listingRatingUpdated = listingUpdate.success;

      return {
        success: true,
        data: {
          provider_rating_updated: providerRatingUpdated,
          listing_rating_updated: listingRatingUpdated,
          analytics_refreshed: true
        }
      };
    } catch (error: any) {
      console.error('[ReviewService] cascadeReviewDelete failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to cascade review deletion: ${error.message}`
      };
    }
  }

  // Provider Response Management
  async addProviderResponse(reviewId: string, providerId: string, response: string): Promise<ApiResponse<Review>> {
    try {
      console.log('[ReviewService] addProviderResponse', { reviewId, providerId });
      const { data: review, error } = await supabase
        .from('reviews')
        .update({
          provider_response: {
            response,
            responded_at: new Date().toISOString()
          },
          updated_at: new Date().toISOString()
        })
        .eq('id', reviewId)
        .eq('provider_id', providerId)
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*)
        `)
        .single();

      if (error) throw error;

      // Send notification to customer
      try {
        await this.notificationService.sendMarketplaceNotification(
          'review_reply',
          review.customer_id,
          { reviewId }
        );
      } catch (error) {
        console.error('[ReviewService] addProviderResponse: failed to send notification', error);
      }

      return {
        success: true,
        data: review,
        message: 'Response added successfully'
      };
    } catch (error: any) {
      console.error('[ReviewService] addProviderResponse failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to add provider response: ${error.message}`
      };
    }
  }

  async updateProviderResponse(reviewId: string, providerId: string, response: string): Promise<ApiResponse<Review>> {
    try {
      console.log('[ReviewService] updateProviderResponse', { reviewId, providerId });
      // Get current response to preserve responded_at
      const currentResult = await this.getReview(reviewId);
      if (!currentResult.success || !currentResult.data) {
        const msg = typeof currentResult.error === 'string' ? currentResult.error : currentResult.error?.message || 'Review not found';
        return { success: false, error: msg };
      }

      const currentResponse = currentResult.data.provider_response;
      
      const { data: review, error } = await supabase
        .from('reviews')
        .update({
          provider_response: {
            response,
            responded_at: currentResponse?.responded_at || new Date().toISOString(),
            edited_at: new Date().toISOString()
          },
          updated_at: new Date().toISOString()
        })
        .eq('id', reviewId)
        .eq('provider_id', providerId)
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: review,
        message: 'Response updated successfully'
      };
    } catch (error: any) {
      console.error('[ReviewService] updateProviderResponse failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to update provider response: ${error.message}`
      };
    }
  }

  async deleteProviderResponse(reviewId: string, providerId: string): Promise<ApiResponse<Review>> {
    try {
      console.log('[ReviewService] deleteProviderResponse', { reviewId, providerId });
      const { data: review, error } = await supabase
        .from('reviews')
        .update({
          provider_response: null,
          updated_at: new Date().toISOString()
        })
        .eq('id', reviewId)
        .eq('provider_id', providerId)
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: review,
        message: 'Response deleted successfully'
      };
    } catch (error: any) {
      console.error('[ReviewService] deleteProviderResponse failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to delete provider response: ${error.message}`
      };
    }
  }

  // Automation: send review reminders for a list of bookings
  async sendReviewReminders(bookingIds: string[] = [], delayHours = 0) {
    try {
      const { notificationService } = await import('@/src/services/notificationService');

      // If no specific bookings provided, default to last 3 days completed without a review
      let targetBookings: Array<{ id: string; client_id: string }> = [];
      if (!bookingIds.length) {
        const since = new Date(Date.now() - 3 * 864e5).toISOString();
        const { data: bookings } = await supabase
          .from('bookings')
          .select('id, client_id, status, booking_date')
          .eq('status', 'completed')
          .gte('booking_date', since);
        const ids = (bookings || []).map((b: any) => b.id);
        if (ids.length) {
          const { data: reviews } = await supabase
            .from('reviews')
            .select('booking_id')
            .in('booking_id', ids);
          const reviewed = new Set((reviews || []).map((r: any) => r.booking_id));
          targetBookings = (bookings || []).filter((b: any) => !reviewed.has(b.id)).map((b: any) => ({ id: b.id, client_id: b.client_id }));
        }
      } else {
        const { data: bookings } = await supabase
          .from('bookings')
          .select('id, client_id')
          .in('id', bookingIds);
        targetBookings = (bookings || []) as any;
      }

      let sent = 0, failed = 0, scheduled = 0;
      for (const b of targetBookings) {
        if (delayHours > 0) {
          // Client-side scheduling not supported server-side; send immediately with delay hint
          const res = await notificationService.sendMarketplaceNotification('review_reminder' as any, b.client_id, { bookingId: b.id, delayHours });
          if (res.success) sent++; else failed++;
        } else {
          const res = await notificationService.sendMarketplaceNotification('review_reminder' as any, b.client_id, { bookingId: b.id });
          if (res.success) sent++; else failed++;
        }
      }

      return { success: true, data: { sent, failed, scheduled } } as any;
    } catch (error: any) {
      return { success: false, error: `Failed to send review reminders: ${error.message}` } as any;
    }
  }

  // Review Verification and Eligibility
  async verifyReviewEligibility(customerId: string, listingId: string, bookingId?: string): Promise<ApiResponse<{ can_review: boolean; reason?: string; existing_review_id?: string; booking_verified: boolean }>> {
    try {
      console.log('[ReviewService] verifyReviewEligibility', { customerId, listingId, bookingId });
      // Check for existing review
      const { data: existingReview } = await supabase
        .from('reviews')
        .select('id')
        .eq('customer_id', customerId)
        .eq('listing_id', listingId)
        .neq('status', 'hidden')
        .single();

      if (existingReview) {
        return {
          success: true,
          data: {
            can_review: false,
            reason: 'You have already reviewed this listing',
            existing_review_id: existingReview.id,
            booking_verified: false
          }
        };
      }

      // Verify booking if provided
      let bookingVerified = false;
      if (bookingId) {
        const { data: booking } = await supabase
          .from('bookings')
          .select('id, status')
          .eq('id', bookingId)
          .eq('customer_id', customerId)
          .eq('listing_id', listingId)
          .single();

        bookingVerified = !!booking && booking.status === 'completed';
      }

      return {
        success: true,
        data: {
          can_review: true,
          booking_verified: bookingVerified
        }
      };
    } catch (error: any) {
      console.error('[ReviewService] verifyReviewEligibility failed', { customerId, listingId, bookingId, error });
      return {
        success: false,
        error: `Failed to verify review eligibility: ${error.message}`
      };
    }
  }

  async markReviewVerified(reviewId: string, verificationMethod: 'booking_verified' | 'manual_verification' | 'photo_verification'): Promise<ApiResponse<Review>> {
    try {
      console.log('[ReviewService] markReviewVerified', { reviewId, verificationMethod });
      const { data: review, error } = await supabase
        .from('reviews')
        .update({
          is_verified: true,
          updated_at: new Date().toISOString()
        })
        .eq('id', reviewId)
        .select(`
          *,
          customer:users!customer_id(*),
          provider:provider_profiles!provider_id(*),
          listing:listings!listing_id(*)
        `)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: review,
        message: 'Review marked as verified'
      };
    } catch (error: any) {
      console.error('[ReviewService] markReviewVerified failed', { reviewId, error });
      return {
        success: false,
        error: `Failed to mark review as verified: ${error.message}`
      };
    }
  }

  // Helper Methods
  private calculateTrend(recentReviews: any[], allReviews: any[]): string {
    if (recentReviews.length === 0) return 'stable';
    
    const recentAvg = recentReviews.reduce((sum, r) => sum + r.rating, 0) / recentReviews.length;
    const olderReviews = allReviews.filter(r => !recentReviews.includes(r));
    
    if (olderReviews.length === 0) return 'stable';
    
    const olderAvg = olderReviews.reduce((sum, r) => sum + r.rating, 0) / olderReviews.length;
    
    if (recentAvg > olderAvg + 0.3) return 'improving';
    if (recentAvg < olderAvg - 0.3) return 'declining';
    return 'stable';
  }

  // Placeholder implementations for interface completeness
  // These would be implemented with full business logic in a real application
  
  async searchReviews(filters: ReviewSearchFilters, page = 1, limit = 10): Promise<ApiResponse<PaginatedResponse<Review>>> {
    // Implementation would include complex filtering logic
    throw new Error('Method not implemented yet');
  }

  async getFeaturedReviews(entityType: 'provider' | 'listing', entityId: string, limit = 5): Promise<ApiResponse<Review[]>> {
    // Implementation would return highest-rated, most helpful reviews
    throw new Error('Method not implemented yet');
  }

  async getRecentReviews(providerId?: string, limit = 10): Promise<ApiResponse<Review[]>> {
    // Implementation would return recent reviews
    throw new Error('Method not implemented yet');
  }

  async getTopReviews(entityType: 'provider' | 'listing', entityId: string, sortBy: 'rating' | 'helpful_votes' | 'recent', limit = 10): Promise<ApiResponse<Review[]>> {
    // Implementation would return top reviews by criteria
    throw new Error('Method not implemented yet');
  }

  async getReviewAnalytics(entityType: 'provider' | 'listing', entityId: string, dateRange?: { start: string; end: string }): Promise<ApiResponse<ReviewAnalytics>> {
    // Implementation would provide comprehensive analytics
    throw new Error('Method not implemented yet');
  }

  async voteReviewHelpful(reviewId: string, voterId: string): Promise<ApiResponse<{ helpful_votes: number; user_voted: boolean }>> {
    // Implementation would handle helpful voting
    throw new Error('Method not implemented yet');
  }

  async removeHelpfulVote(reviewId: string, voterId: string): Promise<ApiResponse<{ helpful_votes: number; user_voted: boolean }>> {
    // Implementation would handle vote removal
    throw new Error('Method not implemented yet');
  }

  async getHelpfulVotes(reviewId: string): Promise<ApiResponse<{ count: number; voter_ids: string[] }>> {
    // Implementation would return vote information
    throw new Error('Method not implemented yet');
  }

  async reportReview(reviewId: string, reportedBy: string, reason: ReviewReport['reason'], description?: string): Promise<ApiResponse<ReviewReport>> {
    // Implementation would handle review reporting
    throw new Error('Method not implemented yet');
  }

  async moderateReview(reviewId: string, action: ReviewModerationAction['action'], moderatorId: string, reason?: string, notes?: string): Promise<ApiResponse<Review>> {
    // Implementation would handle moderation actions
    throw new Error('Method not implemented yet');
  }

  async getReportedReviews(status?: ReviewReport['status']): Promise<ApiResponse<Array<Review & { reports: ReviewReport[] }>>> {
    // Implementation would return reported reviews
    throw new Error('Method not implemented yet');
  }

  async getPendingReviews(page = 1, limit = 10): Promise<ApiResponse<PaginatedResponse<Review>>> {
    // Implementation would return pending reviews for moderation
    throw new Error('Method not implemented yet');
  }

  // Additional interface methods would be implemented here...
  // For brevity, showing pattern for key rating aggregation methods

  // Placeholder implementations for remaining interface methods
  async createResponseTemplate(): Promise<any> { throw new Error('Method not implemented yet'); }
  async getResponseTemplates(): Promise<any> { throw new Error('Method not implemented yet'); }
  async updateResponseTemplate(): Promise<any> { throw new Error('Method not implemented yet'); }
  async deleteResponseTemplate(): Promise<any> { throw new Error('Method not implemented yet'); }
  async getSuggestedResponse(): Promise<any> { throw new Error('Method not implemented yet'); }
  async getReviewInsights(): Promise<any> { throw new Error('Method not implemented yet'); }
  async analyzeSentiment(): Promise<any> { throw new Error('Method not implemented yet'); }
  async extractKeywords(): Promise<any> { throw new Error('Method not implemented yet'); }
  async scheduleReviewReminder(): Promise<any> { throw new Error('Method not implemented yet'); }
  async cancelReviewReminder(): Promise<any> { throw new Error('Method not implemented yet'); }
  async getResponseMetrics(): Promise<any> { throw new Error('Method not implemented yet'); }
  async trackResponsePerformance(): Promise<any> { throw new Error('Method not implemented yet'); }
  async bulkModerateReviews(): Promise<any> { throw new Error('Method not implemented yet'); }
  async bulkUpdateReviews(): Promise<any> { throw new Error('Method not implemented yet'); }
  async syncReviewsWithExternalPlatforms(): Promise<any> { throw new Error('Method not implemented yet'); }
  async importReviewsFromExternalSource(): Promise<any> { throw new Error('Method not implemented yet'); }
  async exportReviews(): Promise<any> { throw new Error('Method not implemented yet'); }
  async generateReviewReport(): Promise<any> { throw new Error('Method not implemented yet'); }
  async validateReview(): Promise<any> { throw new Error('Method not implemented yet'); }
  async checkReviewPolicy(): Promise<any> { throw new Error('Method not implemented yet'); }
  async validateResponseTemplate(): Promise<any> { throw new Error('Method not implemented yet'); }
  async analyzeReviewAuthenticity(): Promise<any> { throw new Error('Method not implemented yet'); }
  async calculateReviewQualityScore(): Promise<any> { throw new Error('Method not implemented yet'); }
}
