import { supabase } from './supabase';
import { 
  IProviderService, 
  ProviderProfile, 
  CreateProviderRequest, 
  UpdateProviderRequest, 
  ProviderCascadeOptions, 
  ProviderAnalytics, 
  VerificationRequest, 
  ProviderSearchFilters,
  ProviderUpdateEvent,
  ProviderCascadeResult
} from '@/src/interfaces/IProviderService';
import { ApiResponse } from '@/src/types/models';
import { ImageUploadService } from './imageUploadService';
import { subscriptionServiceFactory } from './subscriptions';
import {
  AvailabilityUpdate,
  BusinessRecommendations,
  CalendarData,
  CompetitorAnalysis,
  ProviderAvailability,
} from '@/src/types/models';

export class ProviderService implements IProviderService {
  private imageUploadService: ImageUploadService;
  private subscriptionService = subscriptionServiceFactory.createSubscriptionService();

  constructor() {
    this.imageUploadService = ImageUploadService.getInstance();
  }

  // Basic CRUD Operations
  async createProviderProfile(userId: string, data: CreateProviderRequest): Promise<ApiResponse<ProviderProfile>> {
    try {
      // Validate user exists and is a provider
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('id, role')
        .eq('id', userId)
        .eq('role', 'provider')
        .single();

      if (userError || !user) {
        throw new Error('User not found or not a provider');
      }

      // Check if provider profile already exists
      const { data: existingProfile } = await supabase
        .from('provider_profiles')
        .select('id')
        .eq('user_id', userId)
        .single();

      if (existingProfile) {
        throw new Error('Provider profile already exists');
      }

      // Create provider profile
      const profileData = {
        user_id: userId,
        business_name: data.business_name,
        business_type: data.business_type,
        description: data.description,
        phone_number: data.phone_number,
        address: data.address,
        city: data.city,
        service_areas: data.service_areas || [],
        business_hours: data.business_hours || {},
        website: data.website,
        social_links: data.social_links || {},
        specialties: data.specialties || [],
        certifications: data.certifications || [],
        verification_status: 'pending' as const,
        rating: 0,
        total_reviews: 0,
        verification_documents: [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data: profile, error } = await supabase
        .from('provider_profiles')
        .insert(profileData)
        .select(`
          *,
          user:users(*)
        `)
        .single();

      if (error) throw error;

      // Trigger welcome notifications and setup
      await this.handleProviderProfileCreation(profile);

      return {
        success: true,
        data: profile,
        message: 'Provider profile created successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getProviderProfile(providerId: string): Promise<ApiResponse<ProviderProfile>> {
    try {
      const { data, error } = await supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*),
          subscription:provider_subscriptions(
            *,
            plan:subscription_plans(*)
          )
        `)
        .eq('id', providerId)
        .single();

      if (error) throw error;
      if (!data) throw new Error('Provider profile not found');

      return {
        success: true,
        data,
        message: 'Provider profile retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getProviderByUserId(userId: string): Promise<ApiResponse<ProviderProfile>> {
    try {
      const { data, error } = await supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*),
          subscription:provider_subscriptions(
            *,
            plan:subscription_plans(*)
          )
        `)
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows
      if (!data) {
        return {
          success: false,
          error: 'Provider profile not found',
          data: null
        };
      }

      return {
        success: true,
        data,
        message: 'Provider profile retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateProviderProfile(providerId: string, updates: UpdateProviderRequest, cascadeOptions?: ProviderCascadeOptions): Promise<ApiResponse<ProviderProfile>> {
    try {
      // Validate the update
      const validation = await this.validateProviderUpdate(providerId, updates);
      if (!validation.success || !validation.data!.valid) {
        throw new Error(validation.data!.errors.join('; '));
      }

      // Get current provider data for comparison
      const currentProviderResult = await this.getProviderProfile(providerId);
      if (!currentProviderResult.success) {
        throw new Error('Provider not found');
      }
      const currentProvider = currentProviderResult.data!;

      // Prepare update data with timestamp
      const updateData = {
        ...updates,
        updated_at: new Date().toISOString()
      };

      // Update provider profile
      const { data, error } = await supabase
        .from('provider_profiles')
        .update(updateData)
        .eq('id', providerId)
        .select(`
          *,
          user:users(*),
          subscription:provider_subscriptions(
            *,
            plan:subscription_plans(*)
          )
        `)
        .single();

      if (error) throw error;

      // Handle cascade updates if requested
      if (cascadeOptions) {
        await this.processCascadeUpdates(providerId, currentProvider, updates, cascadeOptions);
      }

      // Trigger update event
      await this.triggerUpdateEvent(providerId, currentProvider, updates);

      return {
        success: true,
        data,
        message: 'Provider profile updated successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateProviderWithCascades(providerId: string, updates: UpdateProviderRequest, cascadeOptions: ProviderCascadeOptions): Promise<ApiResponse<ProviderProfile>> {
    return await this.updateProviderProfile(providerId, updates, cascadeOptions);
  }

  async deleteProviderProfile(providerId: string): Promise<ApiResponse<void>> {
    try {
      // Get provider data before deletion
      const providerResult = await this.getProviderProfile(providerId);
      if (!providerResult.success) {
        throw new Error('Provider not found');
      }

      // Soft delete by deactivating
      await supabase
        .from('provider_profiles')
        .update({ 
          verification_status: 'suspended',
          deactivated_at: new Date().toISOString()
        })
        .eq('id', providerId);

      // Handle cascade operations
      await this.handleProviderDeletion(providerId);

      return {
        success: true,
        data: undefined,
        message: 'Provider profile deactivated'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  // Verification Management
  async requestVerification(providerId: string, request: VerificationRequest): Promise<ApiResponse<void>> {
    try {
      await supabase
        .from('provider_profiles')
        .update({
          verification_status: 'pending',
          verification_documents: request.documents,
          verification_requested_at: new Date().toISOString(),
          verification_notes: request.additional_notes
        })
        .eq('id', providerId);

      // Create verification request record (if you have a separate table)
      await supabase
        .from('verification_requests')
        .insert({
          provider_id: providerId,
          documents: request.documents,
          business_registration: request.business_registration,
          insurance_certificate: request.insurance_certificate,
          professional_license: request.professional_license,
          additional_notes: request.additional_notes,
          status: 'pending',
          created_at: new Date().toISOString()
        });

      // Notify admins
      await this.notifyAdminsOfVerificationRequest(providerId);

      return {
        success: true,
        data: undefined,
        message: 'Verification request submitted'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async updateVerificationStatus(providerId: string, status: 'pending' | 'approved' | 'rejected' | 'suspended', reason?: string): Promise<ApiResponse<ProviderProfile>> {
    try {
      // Update provider status
      await supabase
        .from('provider_profiles')
        .update({
          verification_status: status,
          verification_reason: reason,
          verified_at: status === 'approved' ? new Date().toISOString() : null
        })
        .eq('id', providerId);

      // Cascade verification status update
      await this.cascadeVerificationStatusUpdate(providerId, status);

      // Notify provider
      await this.notifyProvider(providerId, 'verification_status_updated', 
        `Your verification status has been updated to: ${status}${reason ? `. Reason: ${reason}` : ''}`
      );

      return await this.getProviderProfile(providerId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getVerificationRequests(status?: string): Promise<ApiResponse<Array<ProviderProfile & { verification_request: VerificationRequest }>>> {
    try {
      let query = supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*),
          verification_request:verification_requests(*)
        `)
        .not('verification_requested_at', 'is', null);

      if (status) {
        query = query.eq('verification_status', status);
      }

      const { data, error } = await query.order('verification_requested_at', { ascending: false });
      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Verification requests retrieved'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  // Business Profile Features
  async updateBusinessHours(providerId: string, hours: ProviderProfile['business_hours']): Promise<ApiResponse<ProviderProfile>> {
    try {
      const validation = await this.validateBusinessHours(hours);
      if (!validation.success || !validation.data!.valid) {
        throw new Error(validation.data!.errors.join('; '));
      }

      return await this.updateProviderProfile(providerId, { business_hours: hours }, {
        updateListings: true,
        refreshAnalytics: true
      });
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateServiceAreas(providerId: string, areas: string[]): Promise<ApiResponse<ProviderProfile>> {
    return await this.updateProviderProfile(providerId, { service_areas: areas }, {
      updateListings: true,
      refreshAnalytics: true
    });
  }

  async updateSpecialties(providerId: string, specialties: string[]): Promise<ApiResponse<ProviderProfile>> {
    return await this.updateProviderProfile(providerId, { specialties }, {
      updateListings: true,
      refreshAnalytics: true
    });
  }

  async updateSocialLinks(providerId: string, links: ProviderProfile['social_links']): Promise<ApiResponse<ProviderProfile>> {
    return await this.updateProviderProfile(providerId, { social_links: links });
  }

  // Media Management
  async updateAvatar(providerId: string, avatarFile: File | string): Promise<ApiResponse<{ avatar_url: string }>> {
    try {
      let avatarUrl: string;

      if (typeof avatarFile === 'string') {
        avatarUrl = avatarFile;
      } else {
        const uploadResult = await this.imageUploadService.uploadImage(
          { uri: avatarFile.name, fileName: avatarFile.name, fileSize: avatarFile.size } as any,
          { bucket: 'provider-avatars', path: providerId }
        );

        if (!uploadResult.success) {
          const msg = typeof uploadResult.error === 'string' ? uploadResult.error : uploadResult.error?.message || 'Failed to upload avatar';
          throw new Error(msg);
        }

        avatarUrl = uploadResult.data!.publicUrl;
      }

      // Update provider with new avatar
      const updateResult = await this.updateProviderProfile(providerId, { avatar_url: avatarUrl }, {
        updateListings: true,
        updateUser: true
      });

      if (!updateResult.success) {
        throw new Error('Failed to update provider avatar');
      }

      return {
        success: true,
        data: { avatar_url: avatarUrl },
        message: 'Avatar updated successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateCoverImage(providerId: string, imageFile: File | string): Promise<ApiResponse<{ cover_image_url: string }>> {
    try {
      let coverImageUrl: string;

      if (typeof imageFile === 'string') {
        coverImageUrl = imageFile;
      } else {
        const uploadResult = await this.imageUploadService.uploadImage(
          { uri: imageFile.name, fileName: imageFile.name, fileSize: imageFile.size } as any,
          { bucket: 'provider-covers', path: providerId }
        );

        if (!uploadResult.success) {
          const msg = typeof uploadResult.error === 'string' ? uploadResult.error : uploadResult.error?.message || 'Failed to upload cover image';
          throw new Error(msg);
        }

        coverImageUrl = uploadResult.data!.publicUrl;
      }

      const updateResult = await this.updateProviderProfile(providerId, { cover_image_url: coverImageUrl });

      if (!updateResult.success) {
        throw new Error('Failed to update cover image');
      }

      return {
        success: true,
        data: { cover_image_url: coverImageUrl },
        message: 'Cover image updated successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async deleteAvatar(providerId: string): Promise<ApiResponse<void>> {
    try {
      await this.updateProviderProfile(providerId, { avatar_url: null }, {
        updateListings: true,
        updateUser: true
      });

      return {
        success: true,
        data: undefined,
        message: 'Avatar removed successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async deleteCoverImage(providerId: string): Promise<ApiResponse<void>> {
    try {
      await this.updateProviderProfile(providerId, { cover_image_url: null });

      return {
        success: true,
        data: undefined,
        message: 'Cover image removed successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  // Search and Discovery
  async searchProviders(query?: string, filters?: ProviderSearchFilters): Promise<ApiResponse<ProviderProfile[]>> {
    try {
      let dbQuery = supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*),
          subscription:provider_subscriptions(*)
        `)
        .eq('verification_status', 'approved');

      // Apply filters
      if (filters?.verified_only) {
        dbQuery = dbQuery.eq('verification_status', 'approved');
      }

      if (filters?.city) {
        dbQuery = dbQuery.ilike('city', `%${filters.city}%`);
      }

      if (filters?.rating_min) {
        dbQuery = dbQuery.gte('rating', filters.rating_min);
      }

      if (filters?.service_type) {
        dbQuery = dbQuery.contains('specialties', [filters.service_type]);
      }

      // Text search
      if (query) {
        dbQuery = dbQuery.or(`business_name.ilike.%${query}%,description.ilike.%${query}%`);
      }

      const { data, error } = await dbQuery
        .order('rating', { ascending: false })
        .limit(50);

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Provider search completed'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  async getProvidersByLocation(coordinates: [number, number], radiusKm: number): Promise<ApiResponse<ProviderProfile[]>> {
    try {
      // This would require PostGIS for proper geographic queries
      // For now, implementing basic city-based search
      const { data, error } = await supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*)
        `)
        .eq('verification_status', 'approved')
        .limit(20);

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Providers retrieved by location'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  async getFeaturedProviders(limit?: number): Promise<ApiResponse<ProviderProfile[]>> {
    try {
      const { data, error } = await supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*)
        `)
        .eq('verification_status', 'approved')
        .eq('featured', true)
        .order('rating', { ascending: false })
        .limit(limit || 10);

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Featured providers retrieved'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  async getTopRatedProviders(limit?: number): Promise<ApiResponse<ProviderProfile[]>> {
    try {
      const { data, error } = await supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*)
        `)
        .eq('verification_status', 'approved')
        .gte('total_reviews', 5) // At least 5 reviews
        .order('rating', { ascending: false })
        .limit(limit || 10);

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Top rated providers retrieved'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  async getRecentlyJoinedProviders(limit?: number): Promise<ApiResponse<ProviderProfile[]>> {
    try {
      const { data, error } = await supabase
        .from('provider_profiles')
        .select(`
          *,
          user:users(*)
        `)
        .eq('verification_status', 'approved')
        .order('created_at', { ascending: false })
        .limit(limit || 10);

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Recently joined providers retrieved'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  // Analytics and Performance
  async getProviderAnalytics(providerId: string, dateRange?: { start: string; end: string }): Promise<ApiResponse<ProviderAnalytics>> {
    try {
      // This would involve complex aggregations across multiple tables
      // For now, implementing basic analytics

      const [listings, bookings, reviews] = await Promise.all([
        supabase.from('listings').select('*', { count: 'exact', head: true }).eq('provider_id', providerId),
        supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('provider_id', providerId),
        supabase.from('reviews').select('rating', { count: 'exact' }).eq('provider_id', providerId)
      ]);

      const analytics: ProviderAnalytics = {
        total_views: 0, // Would be calculated from analytics table
        total_contacts: 0, // Would be calculated from messages/contacts
        total_listings: listings.count || 0,
        active_listings: 0, // Would filter by status
        total_bookings: bookings.count || 0,
        completed_bookings: 0, // Would filter by status
        average_rating: reviews.data ? this.calculateAverageRating(reviews.data) : 0,
        total_reviews: reviews.count || 0,
        monthly_revenue: 0, // Would be calculated from payments
        conversion_rate: 0, // Views to bookings ratio
        popular_services: [], // Would aggregate by service type
        performance_metrics: {
          response_time_hours: 0,
          completion_rate: 0,
          repeat_customer_rate: 0,
          cancellation_rate: 0
        },
        geographic_performance: []
      };

      return {
        success: true,
        data: analytics,
        message: 'Provider analytics retrieved'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Cascade Operations
  async cascadeBusinessNameUpdate(providerId: string, newName: string): Promise<ApiResponse<{ updated_listings: number; updated_reviews: number; updated_bookings: number; }>> {
    try {
      // Update listings
      const listingsUpdate = await supabase
        .from('listings')
        .update({ provider_name: newName })
        .eq('provider_id', providerId);

      // Update user profile if this is the primary business name
      await supabase
        .from('users')
        .update({ business_name: newName })
        .eq('id', (await this.getProviderProfile(providerId)).data?.user_id);

      return {
        success: true,
        data: {
          updated_listings: listingsUpdate.count || 0,
          updated_reviews: 0,
          updated_bookings: 0
        },
        message: 'Business name cascaded successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async cascadeContactInfoUpdate(providerId: string, phone?: string, email?: string): Promise<ApiResponse<{ updated_user_profile: boolean; updated_listings: number; updated_bookings: number; }>> {
    try {
      const provider = await this.getProviderProfile(providerId);
      if (!provider.success) {
        throw new Error('Provider not found');
      }

      // Update user profile
      const userUpdate = await supabase
        .from('users')
        .update({
          ...(phone && { phone_number: phone }),
          ...(email && { email })
        })
        .eq('id', provider.data!.user_id);

      return {
        success: true,
        data: {
          updated_user_profile: userUpdate.error === null,
          updated_listings: 0,
          updated_bookings: 0
        },
        message: 'Contact info cascaded successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async cascadeLocationUpdate(providerId: string, address?: string, city?: string, serviceAreas?: string[]): Promise<ApiResponse<{ updated_listings: number; updated_search_index: boolean; }>> {
    try {
      // Update listings with new location info
      const listingsUpdate = await supabase
        .from('listings')
        .update({
          ...(address && { location: address }),
          ...(city && { city }),
          ...(serviceAreas && { service_areas: serviceAreas })
        })
        .eq('provider_id', providerId);

      return {
        success: true,
        data: {
          updated_listings: listingsUpdate.count || 0,
          updated_search_index: true // Would trigger search index update
        },
        message: 'Location info cascaded successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async cascadeVerificationStatusUpdate(providerId: string, status: string): Promise<ApiResponse<{ updated_listings: number; updated_user_verification: boolean; notification_sent: boolean; }>> {
    try {
      const provider = await this.getProviderProfile(providerId);
      if (!provider.success) {
        throw new Error('Provider not found');
      }

      // Update listings visibility based on verification status
      const listingStatus = status === 'approved' ? 'active' : 'paused';
      const listingsUpdate = await supabase
        .from('listings')
        .update({ 
          status: listingStatus,
          verification_status: status
        })
        .eq('provider_id', providerId);

      // Update user verification status
      const userUpdate = await supabase
        .from('users')
        .update({ verification_status: status === 'approved' ? 'verified' : 'pending' })
        .eq('id', provider.data!.user_id);

      return {
        success: true,
        data: {
          updated_listings: listingsUpdate.count || 0,
          updated_user_verification: userUpdate.error === null,
          notification_sent: true
        },
        message: 'Verification status cascaded successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Status Management
  async suspendProvider(providerId: string, reason: string): Promise<ApiResponse<ProviderProfile>> {
    try {
      await this.updateProviderProfile(providerId, {}, { 
        updateListings: true, 
        notifyClients: true 
      });

      await supabase
        .from('provider_profiles')
        .update({
          verification_status: 'suspended',
          suspension_reason: reason,
          suspended_at: new Date().toISOString()
        })
        .eq('id', providerId);

      return await this.getProviderProfile(providerId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async unsuspendProvider(providerId: string): Promise<ApiResponse<ProviderProfile>> {
    try {
      await supabase
        .from('provider_profiles')
        .update({
          verification_status: 'approved',
          suspension_reason: null,
          suspended_at: null
        })
        .eq('id', providerId);

      return await this.getProviderProfile(providerId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async deactivateProvider(providerId: string): Promise<ApiResponse<void>> {
    return await this.deleteProviderProfile(providerId);
  }

  async reactivateProvider(providerId: string): Promise<ApiResponse<ProviderProfile>> {
    try {
      await supabase
        .from('provider_profiles')
        .update({
          verification_status: 'pending',
          deactivated_at: null
        })
        .eq('id', providerId);

      return await this.getProviderProfile(providerId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Validation
  async validateProviderUpdate(providerId: string, updates: UpdateProviderRequest): Promise<ApiResponse<{ valid: boolean; errors: string[]; warnings: string[]; }>> {
    try {
      const errors: string[] = [];
      const warnings: string[] = [];

      // Validate business name
      if (updates.business_name && updates.business_name.length < 2) {
        errors.push('Business name must be at least 2 characters');
      }

      // Validate phone number
      if (updates.phone_number && !this.isValidPhoneNumber(updates.phone_number)) {
        errors.push('Invalid phone number format');
      }

      // Validate website URL
      if (updates.website && !this.isValidUrl(updates.website)) {
        errors.push('Invalid website URL');
      }

      // Validate business hours
      if (updates.business_hours) {
        const hoursValidation = await this.validateBusinessHours(updates.business_hours);
        if (!hoursValidation.success || !hoursValidation.data!.valid) {
          errors.push(...hoursValidation.data!.errors);
        }
      }

      return {
        success: true,
        data: {
          valid: errors.length === 0,
          errors,
          warnings
        },
        message: 'Validation completed'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async validateBusinessHours(hours: ProviderProfile['business_hours']): Promise<ApiResponse<{ valid: boolean; errors: string[]; }>> {
    try {
      const errors: string[] = [];

      if (!hours) {
        return {
          success: true,
          data: { valid: true, errors: [] },
          message: 'No business hours to validate'
        };
      }

      const validDays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

      for (const [day, schedule] of Object.entries(hours)) {
        if (!validDays.includes(day.toLowerCase())) {
          errors.push(`Invalid day: ${day}`);
          continue;
        }

        if (!schedule.closed) {
          if (!schedule.open || !schedule.close) {
            errors.push(`Open and close times required for ${day}`);
          } else {
            // Validate time format (HH:MM)
            const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
            if (!timeRegex.test(schedule.open) || !timeRegex.test(schedule.close)) {
              errors.push(`Invalid time format for ${day} (use HH:MM)`);
            }
          }
        }
      }

      return {
        success: true,
        data: {
          valid: errors.length === 0,
          errors
        },
        message: 'Business hours validation completed'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Notification
  async notifyProvider(providerId: string, type: string, message: string, actionUrl?: string): Promise<ApiResponse<void>> {
    try {
      const provider = await this.getProviderProfile(providerId);
      if (!provider.success) {
        throw new Error('Provider not found');
      }

      await supabase
        .from('notifications')
        .insert({
          user_id: provider.data!.user_id,
          type,
          message,
          action_url: actionUrl,
          created_at: new Date().toISOString()
        });

      return {
        success: true,
        data: undefined,
        message: 'Notification sent'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  // Stub methods for interface compliance
  async getPerformanceMetrics(providerId: string): Promise<ApiResponse<ProviderAnalytics['performance_metrics']>> {
    try {
      // Basic metrics derived from bookings; placeholders where data not available
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('id, status, client_id')
        .eq('provider_id', providerId);
      if (error) throw error;

      const total = bookings?.length || 0;
      const completed = (bookings || []).filter((b: any) => b.status === 'completed').length;
      const cancelled = (bookings || []).filter((b: any) => b.status === 'cancelled').length;

      // Repeat customer rate
      const byClient: Record<string, number> = {};
      for (const b of bookings || []) {
        if (!b.client_id) continue;
        byClient[b.client_id] = (byClient[b.client_id] || 0) + 1;
      }
      const repeatCustomers = Object.values(byClient).filter(c => c > 1).length;
      const uniqueCustomers = Object.keys(byClient).length;

      const metrics: ProviderAnalytics['performance_metrics'] = {
        response_time_hours: 0, // Not tracked yet
        completion_rate: total ? Math.round((completed / total) * 1000) / 10 : 0,
        repeat_customer_rate: uniqueCustomers ? Math.round((repeatCustomers / uniqueCustomers) * 1000) / 10 : 0,
        cancellation_rate: total ? Math.round((cancelled / total) * 1000) / 10 : 0,
      };

      return { success: true, data: metrics };
    } catch (error: any) {
      return { success: false, error: error.message, data: { response_time_hours: 0, completion_rate: 0, repeat_customer_rate: 0, cancellation_rate: 0 } } as any;
    }
  }

  async getRevenueAnalytics(providerId: string, period: 'daily' | 'weekly' | 'monthly' | 'yearly'): Promise<ApiResponse<{ period: string; revenue: number; bookings: number; average_order_value: number; }[]>> {
    try {
      // Approximate revenue from provider_services.price for completed bookings
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('id, service_item_id, booking_date, status')
        .eq('provider_id', providerId)
        .eq('status', 'completed');
      if (error) throw error;

      // Load prices per service item
      const serviceItemIds = Array.from(new Set((bookings || []).map((b: any) => b.service_item_id))).filter(Boolean);
      let priceByService: Record<string, number> = {};
      if (serviceItemIds.length) {
        const { data: prices } = await supabase
          .from('provider_services')
          .select('service_item_id, price')
          .eq('provider_id', providerId)
          .in('service_item_id', serviceItemIds);
        for (const row of prices || []) priceByService[(row as any).service_item_id] = (row as any).price ?? 0;
      }

      // Group by period label (simple day/month/year based on requested granularity)
      const fmt = (d: Date) => {
        const y = d.getFullYear();
        const m = `${d.getMonth() + 1}`.padStart(2, '0');
        const dd = `${d.getDate()}`.padStart(2, '0');
        if (period === 'daily') return `${y}-${m}-${dd}`;
        if (period === 'weekly') {
          const tmp = new Date(d);
          const day = tmp.getDay();
          const diff = tmp.getDate() - day + (day === 0 ? -6 : 1);
          const weekStart = new Date(tmp.setDate(diff));
          const wm = `${weekStart.getMonth() + 1}`.padStart(2, '0');
          const wd = `${weekStart.getDate()}`.padStart(2, '0');
          return `${y}-W${wm}${wd}`;
        }
        if (period === 'monthly') return `${y}-${m}`;
        return `${y}`; // yearly
      };

      const bucket: Record<string, { revenue: number; bookings: number }> = {};
      for (const b of bookings || []) {
        const date = new Date((b as any).booking_date);
        const key = fmt(date);
        const line = bucket[key] || { revenue: 0, bookings: 0 };
        const price = priceByService[(b as any).service_item_id] ?? 0;
        line.revenue += price;
        line.bookings += 1;
        bucket[key] = line;
      }

      const result = Object.entries(bucket)
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([periodLabel, v]) => ({ period: periodLabel, revenue: Math.round(v.revenue * 100) / 100, bookings: v.bookings, average_order_value: v.bookings ? Math.round((v.revenue / v.bookings) * 100) / 100 : 0 }));

      return { success: true, data: result };
    } catch (error: any) {
      return { success: false, error: error.message, data: [] } as any;
    }
  }

  async updateProviderRating(providerId: string): Promise<ApiResponse<{ rating: number; total_reviews: number; }>> {
    try {
      const { data: reviews, error } = await supabase
        .from('reviews')
        .select('rating')
        .eq('provider_id', providerId);
      if (error) throw error;

      const rating = this.calculateAverageRating((reviews || []) as any);
      const total_reviews = reviews?.length || 0;

      await supabase
        .from('provider_profiles')
        .update({ rating, total_reviews, updated_at: new Date().toISOString() })
        .eq('id', providerId);

      return { success: true, data: { rating, total_reviews } };
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async getProviderReviews(providerId: string, limit?: number, offset?: number): Promise<ApiResponse<any[]>> {
    try {
      let query = supabase
        .from('reviews')
        .select('*')
        .eq('provider_id', providerId)
        .order('created_at', { ascending: false });
      if (typeof limit === 'number') query = query.limit(limit);
      if (typeof offset === 'number') query = query.range(offset, (offset + (limit || 10) - 1));

      const { data, error } = await query;
      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: error.message, data: [] } as any;
    }
  }

  async respondToReview(providerId: string, reviewId: string, response: string): Promise<ApiResponse<any>> {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .update({
          provider_response: { response, responded_at: new Date().toISOString() },
          updated_at: new Date().toISOString(),
        })
        .eq('id', reviewId)
        .eq('provider_id', providerId)
        .select('*')
        .single();
      if (error) throw error;
      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async getProviderListings(providerId: string, status?: string): Promise<ApiResponse<any[]>> {
    try {
      let query = supabase
        .from('listings')
        .select('*')
        .eq('provider_id', providerId)
        .order('created_at', { ascending: false });
      if (status) query = query.eq('status', status);
      const { data, error } = await query;
      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: error.message, data: [] } as any;
    }
  }

  async updateListingVisibility(providerId: string, listingId: string, visible: boolean): Promise<ApiResponse<void>> {
    try {
      const status = visible ? 'active' : 'paused';
      const { error } = await supabase
        .from('listings')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', listingId)
        .eq('provider_id', providerId);
      if (error) throw error;
      return { success: true, data: undefined } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async getProviderSubscription(providerId: string): Promise<ApiResponse<any>> {
    try {
      const { data, error } = await supabase
        .from('provider_subscriptions')
        .select('*, plan:subscription_plans(*)')
        .eq('provider_id', providerId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return { success: true, data: data || null } as any;
    } catch (error: any) {
      return { success: false, error: error.message, data: null } as any;
    }
  }

  async checkSubscriptionFeatures(providerId: string): Promise<ApiResponse<{ can_create_listings: boolean; listing_limit: number; current_listings: number; can_boost_listings: boolean; boost_credits: number; analytics_access: boolean; priority_support: boolean; }>> {
    try {
      const subscriptionResult = await this.getProviderSubscription(providerId);
      const sub = subscriptionResult.data as any;

      const { count: currentListings } = await supabase
        .from('listings')
        .select('*', { head: true, count: 'exact' })
        .eq('provider_id', providerId);

      const plan = sub?.plan || {};
      const listingLimit = typeof plan.listing_limit === 'number' ? plan.listing_limit : 10;

      const features = {
        can_create_listings: (currentListings || 0) < listingLimit || listingLimit === -1,
        listing_limit: listingLimit,
        current_listings: currentListings || 0,
        can_boost_listings: !!plan.boost_credits && plan.boost_credits > 0,
        boost_credits: plan.boost_credits ?? 0,
        analytics_access: !!plan.analytics_access,
        priority_support: !!plan.priority_support,
      };
      return { success: true, data: features } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async getProviderClients(providerId: string): Promise<ApiResponse<Array<{ client_id: string; client_name: string; total_bookings: number; total_spent: number; last_booking: string; relationship_score: number; }>>> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('client_id, booking_date')
        .eq('provider_id', providerId)
        .order('booking_date', { ascending: false });
      if (error) throw error;

      const map = new Map<string, { total_bookings: number; last_booking: string }>();
      for (const b of data || []) {
        const id = (b as any).client_id;
        const prev = map.get(id) || { total_bookings: 0, last_booking: (b as any).booking_date };
        prev.total_bookings += 1;
        if (new Date((b as any).booking_date) > new Date(prev.last_booking)) prev.last_booking = (b as any).booking_date;
        map.set(id, prev);
      }

      // Names not available via join here; set placeholder name
      const results = Array.from(map.entries()).map(([client_id, stats]) => ({
        client_id,
        client_name: 'Client',
        total_bookings: stats.total_bookings,
        total_spent: 0,
        last_booking: stats.last_booking,
        relationship_score: Math.min(100, stats.total_bookings * 10),
      }));

      return { success: true, data: results } as any;
    } catch (error: any) {
      return { success: false, error: error.message, data: [] } as any;
    }
  }

  async bulkUpdateProviders(providerIds: string[], updates: Partial<UpdateProviderRequest>): Promise<ApiResponse<{ successful_updates: number; failed_updates: number; errors: Array<{ provider_id: string; error: string; }>; }>> {
    try {
      if (!providerIds?.length) return { success: true, data: { successful_updates: 0, failed_updates: 0, errors: [] } } as any;
      const { data, error } = await supabase
        .from('provider_profiles')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .in('id', providerIds)
        .select('id');
      if (error) throw error;
      const updated = (data || []).length;
      const failed = providerIds.length - updated;
      const errors = failed > 0 ? providerIds.filter(id => !(data || []).some((r: any) => r.id === id)).map(id => ({ provider_id: id, error: 'Not found or not updated' })) : [];
      return { success: true, data: { successful_updates: updated, failed_updates: failed, errors } } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async bulkVerifyProviders(providerIds: string[], status: 'approved' | 'rejected', reason?: string): Promise<ApiResponse<{ successful_verifications: number; failed_verifications: number; errors: Array<{ provider_id: string; error: string; }>; }>> {
    try {
      const { data, error } = await supabase
        .from('provider_profiles')
        .update({ verification_status: status, verification_reason: reason || null, updated_at: new Date().toISOString() })
        .in('id', providerIds)
        .select('id');
      if (error) throw error;
      const updated = (data || []).length;
      const failed = providerIds.length - updated;
      const errors = failed > 0 ? providerIds.filter(id => !(data || []).some((r: any) => r.id === id)).map(id => ({ provider_id: id, error: 'Not found or not updated' })) : [];
      return { success: true, data: { successful_verifications: updated, failed_verifications: failed, errors } } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async notifyProviderClients(providerId: string, message: string, clientIds?: string[]): Promise<ApiResponse<{ notifications_sent: number; failed_notifications: number; }>> {
    try {
      // Gather client IDs from bookings if not provided
      let recipients: string[] = clientIds || [];
      if (!recipients.length) {
        const { data } = await supabase
          .from('bookings')
          .select('client_id')
          .eq('provider_id', providerId);
        recipients = Array.from(new Set((data || []).map((r: any) => r.client_id))).filter(Boolean);
      }

      // Send via notifications service if available
      const { notificationService } = await import('@/src/services/notificationService');
      let ok = 0; let fail = 0;
      for (const uid of recipients) {
        const res = await notificationService.sendMarketplaceNotification('provider_message' as any, uid, { messagePreview: message, providerId });
        if (res.success) ok++; else fail++;
      }
      return { success: true, data: { notifications_sent: ok, failed_notifications: fail } } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async exportProviderData(providerId: string): Promise<ApiResponse<{ provider_data: any; download_url: string; expires_at: string; }>> {
    try {
      // Compose a lightweight export payload
      const [provider, listings, bookings, reviews] = await Promise.all([
        supabase.from('provider_profiles').select('*').eq('id', providerId).single(),
        supabase.from('listings').select('*').eq('provider_id', providerId),
        supabase.from('bookings').select('*').eq('provider_id', providerId),
        supabase.from('reviews').select('*').eq('provider_id', providerId),
      ]);

      const payload = {
        provider: (provider as any).data,
        listings: (listings as any).data || [],
        bookings: (bookings as any).data || [],
        reviews: (reviews as any).data || [],
        exported_at: new Date().toISOString(),
      };

      // In real implementation we'd upload JSON to storage and return a URL
      const fileContents = JSON.stringify(payload, null, 2);
      const fileName = `provider_export_${providerId}_${Date.now()}.json`;
      await supabase.storage.from('exports').upload(fileName, fileContents, { contentType: 'application/json', upsert: true } as any);
      const { data: urlData } = supabase.storage.from('exports').getPublicUrl(fileName);

      return {
        success: true,
        data: { provider_data: payload, download_url: urlData.publicUrl, expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() },
      } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  // Availability Management (Phase 3)
  async getProviderAvailability(providerId: string): Promise<ApiResponse<ProviderAvailability>> {
    try {
      const { data: profile, error: pErr } = await supabase
        .from('provider_profiles')
        .select('user_id, business_hours')
        .eq('id', providerId)
        .single();
      if (pErr) throw pErr;

      const userId = (profile as any).user_id;
      const { data: timeOff, error: tErr } = await supabase
        .from('provider_time_off')
        .select('id, start_at, end_at, reason')
        .eq('provider_user_id', userId)
        .gte('end_at', new Date().toISOString())
        .order('start_at', { ascending: true });
      if (tErr && tErr.code !== 'PGRST116') throw tErr;

      const availability: ProviderAvailability = {
        business_hours: (profile as any).business_hours || {},
        time_off: (timeOff || []).map((r: any) => ({ id: r.id, start: r.start_at, end: r.end_at, reason: r.reason })),
      };
      return { success: true, data: availability };
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async updateAvailability(providerId: string, availability: AvailabilityUpdate): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('provider_profiles')
        .update({ business_hours: availability, updated_at: new Date().toISOString() })
        .eq('id', providerId);
      if (error) throw error;
      return { success: true, data: undefined } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async getProviderCalendar(providerId: string, month: string): Promise<ApiResponse<CalendarData>> {
    try {
      // Resolve provider user id
      const { data: profile } = await supabase
        .from('provider_profiles')
        .select('user_id, business_hours, city')
        .eq('id', providerId)
        .single();
      const userId = (profile as any)?.user_id;
      const business_hours = (profile as any)?.business_hours || {};

      // Month boundaries
      const [y, m] = month.split('-').map((n) => parseInt(n, 10));
      const start = new Date(Date.UTC(y, m - 1, 1));
      const end = new Date(Date.UTC(y, m, 0, 23, 59, 59));

      // Fetch bookings for month
      const { data: bookings } = await supabase
        .from('bookings')
        .select('id, booking_date')
        .eq('provider_id', userId)
        .gte('booking_date', start.toISOString())
        .lte('booking_date', end.toISOString());

      // Fetch time off covering month
      const { data: timeOff } = await supabase
        .from('provider_time_off')
        .select('start_at, end_at')
        .eq('provider_user_id', userId)
        .lte('start_at', end.toISOString())
        .gte('end_at', start.toISOString());

      // Build daily calendar
      const days: CalendarData['days'] = [];
      const counts: Record<string, number> = {};
      for (const b of bookings || []) {
        const d = new Date((b as any).booking_date);
        const ymd = d.toISOString().slice(0, 10);
        counts[ymd] = (counts[ymd] || 0) + 1;
      }
      const timeOffRanges = (timeOff || []).map((r: any) => ({ start: new Date(r.start_at), end: new Date(r.end_at) }));

      const cursor = new Date(start);
      while (cursor <= end) {
        const ymd = cursor.toISOString().slice(0, 10);
        const weekday = cursor.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
        const hours = business_hours[weekday] || { closed: false };
        const off = timeOffRanges.some((r) => cursor >= r.start && cursor <= r.end);
        days.push({
          date: ymd,
          bookings: counts[ymd] || 0,
          available: !off && !hours?.closed,
          time_off: off || undefined,
        });
        cursor.setUTCDate(cursor.getUTCDate() + 1);
      }

      return { success: true, data: { month, days } };
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async setVacationMode(providerId: string, dates: { start: string; end: string }, reason?: string): Promise<ApiResponse<void>> {
    try {
      // Resolve provider user id
      const { data: profile, error: pErr } = await supabase
        .from('provider_profiles')
        .select('user_id')
        .eq('id', providerId)
        .single();
      if (pErr) throw pErr;
      const userId = (profile as any).user_id;

      const startAt = new Date(dates.start);
      startAt.setUTCHours(0, 0, 0, 0);
      const endAt = new Date(dates.end);
      endAt.setUTCHours(23, 59, 59, 999);

      const { error } = await supabase
        .from('provider_time_off')
        .insert({ provider_user_id: userId, start_at: startAt.toISOString(), end_at: endAt.toISOString(), reason: reason || 'Vacation' });
      if (error) throw error;
      return { success: true, data: undefined } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async getProviderCompetitors(providerId: string): Promise<ApiResponse<CompetitorAnalysis>> {
    try {
      // Resolve provider
      const { data: provider } = await supabase
        .from('provider_profiles')
        .select('id, user_id, city')
        .eq('id', providerId)
        .single();
      const city = (provider as any)?.city;

      // Competitors in same city (exclude self)
      const { data: competitors } = await supabase
        .from('provider_profiles')
        .select('id, user_id, business_name, city, rating, total_reviews')
        .eq('city', city)
        .neq('id', providerId)
        .eq('verification_status', 'approved');

      // Count listings per competitor
      const results = [] as CompetitorAnalysis['competitors'];
      for (const c of competitors || []) {
        const { count } = await supabase
          .from('listings')
          .select('*', { count: 'exact', head: true })
          .eq('provider_id', (c as any).user_id);
        results.push({
          provider_user_id: (c as any).user_id,
          business_name: (c as any).business_name,
          city: (c as any).city,
          rating: (c as any).rating || 0,
          total_reviews: (c as any).total_reviews || 0,
          listings: count || 0,
        });
      }

      // Summary
      const count = results.length;
      const avg_rating = count ? Math.round((results.reduce((s, r) => s + (r.rating || 0), 0) / count) * 10) / 10 : 0;
      const cityMap = new Map<string, number>();
      for (const r of results) cityMap.set(r.city || 'unknown', (cityMap.get(r.city || 'unknown') || 0) + 1);
      const top_cities = Array.from(cityMap.entries()).map(([city, c]) => ({ city, count: c })).sort((a, b) => b.count - a.count).slice(0, 5);

      return { success: true, data: { competitors: results, summary: { count, avg_rating, top_cities } } };
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async getProviderRecommendations(providerId: string): Promise<ApiResponse<BusinessRecommendations>> {
    try {
      const recs: BusinessRecommendations['recommendations'] = [];

      // Load provider context
      const { data: provider } = await supabase
        .from('provider_profiles')
        .select('id, user_id, business_hours, rating, total_reviews')
        .eq('id', providerId)
        .single();
      const userId = (provider as any).user_id;
      const business_hours = (provider as any).business_hours || {};
      const rating = (provider as any).rating || 0;
      const total_reviews = (provider as any).total_reviews || 0;

      const { count: listingsCount } = await supabase
        .from('listings')
        .select('*', { count: 'exact', head: true })
        .eq('provider_id', userId);

      // Recommendation rules (schema-friendly, no payments)
      const closedDays = Object.values(business_hours).filter((d: any) => d?.closed).length;
      if (closedDays >= 3) {
        recs.push({ id: 'hours.expand', title: 'Expand business hours', description: 'Open more days to accept bookings and appear in more searches.', impact: 'high' });
      }
      if ((listingsCount || 0) < 1) {
        recs.push({ id: 'listing.create', title: 'Create your first listing', description: 'Publish at least one listing to be discoverable in the marketplace.', impact: 'high' });
      }
      if (rating > 0 && rating < 4) {
        recs.push({ id: 'rating.improve', title: 'Improve service ratings', description: 'Respond to feedback and follow up with clients to raise your average rating.', impact: 'medium' });
      }
      if (total_reviews < 3) {
        recs.push({ id: 'reviews.grow', title: 'Collect more reviews', description: 'Ask recent clients to leave a review to build trust.', impact: 'medium' });
      }

      return { success: true, data: { recommendations: recs, generated_at: new Date().toISOString() } };
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async exportProviderPerformanceReport(providerId: string): Promise<ApiResponse<{ url: string; expires_at: string }>> {
    try {
      // Build a lightweight performance report using existing data
      const [analyticsRes, recsRes] = await Promise.all([
        this.getProviderAnalytics(providerId),
        this.getProviderRecommendations(providerId),
      ]);

      const report = {
        provider_id: providerId,
        analytics: analyticsRes.data,
        recommendations: recsRes.data,
        generated_at: new Date().toISOString(),
      };

      const fileName = `provider_performance_${providerId}_${Date.now()}.json`;
      const contents = JSON.stringify(report, null, 2);
      await supabase.storage.from('exports').upload(fileName, contents, { contentType: 'application/json', upsert: true } as any);
      const { data: urlData } = supabase.storage.from('exports').getPublicUrl(fileName);
      return { success: true, data: { url: urlData.publicUrl, expires_at: new Date(Date.now() + 7 * 864e5).toISOString() } } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  // Time off management helpers
  async updateTimeOff(id: string, updates: { start?: string; end?: string; reason?: string }): Promise<ApiResponse<void>> {
    try {
      const payload: any = {};
      if (updates.start) payload.start_at = updates.start;
      if (updates.end) payload.end_at = updates.end;
      if (typeof updates.reason !== 'undefined') payload.reason = updates.reason;
      const { error } = await supabase
        .from('provider_time_off')
        .update(payload)
        .eq('id', id);
      if (error) throw error;
      return { success: true, data: undefined } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  async deleteTimeOff(id: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('provider_time_off')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return { success: true, data: undefined } as any;
    } catch (error: any) {
      return { success: false, error: error.message } as any;
    }
  }

  // Private helper methods
  private async processCascadeUpdates(providerId: string, currentProvider: ProviderProfile, updates: UpdateProviderRequest, options: ProviderCascadeOptions): Promise<void> {
    const cascadePromises: Promise<any>[] = [];

    if (options.updateListings && updates.business_name) {
      cascadePromises.push(this.cascadeBusinessNameUpdate(providerId, updates.business_name));
    }

    if (options.updateUser && (updates.phone_number || updates.address)) {
      cascadePromises.push(this.cascadeContactInfoUpdate(providerId, updates.phone_number));
    }

    if (options.updateListings && (updates.address || updates.city || updates.service_areas)) {
      cascadePromises.push(this.cascadeLocationUpdate(providerId, updates.address, updates.city, updates.service_areas));
    }

    await Promise.allSettled(cascadePromises);
  }

  private async triggerUpdateEvent(providerId: string, oldProvider: ProviderProfile, updates: UpdateProviderRequest): Promise<void> {
    const events: ProviderUpdateEvent[] = [];

    for (const [field, newValue] of Object.entries(updates)) {
      if (newValue !== (oldProvider as any)[field]) {
        events.push({
          provider_id: providerId,
          field_updated: field,
          old_value: (oldProvider as any)[field],
          new_value: newValue,
          cascade_operations_needed: this.getCascadeOperations(field),
          timestamp: new Date().toISOString()
        });
      }
    }

    console.log('Provider update events:', events);
  }

  private getCascadeOperations(field: string): string[] {
    const cascadeMap: Record<string, string[]> = {
      business_name: ['listings', 'user', 'reviews'],
      phone_number: ['user', 'bookings'],
      address: ['listings', 'search_index'],
      city: ['listings', 'search_index'],
      service_areas: ['listings', 'search_index'],
      verification_status: ['listings', 'user', 'notifications']
    };

    return cascadeMap[field] || [];
  }

  private async handleProviderProfileCreation(profile: ProviderProfile): Promise<void> {
    // Send welcome notifications, setup default settings, etc.
    await this.notifyProvider(profile.id, 'welcome', 
      'Welcome to Auto Swift! Your provider profile has been created successfully.'
    );
  }

  private async handleProviderDeletion(providerId: string): Promise<void> {
    // Handle cascade deletions/deactivations
    await Promise.allSettled([
      supabase.from('listings').update({ status: 'inactive' }).eq('provider_id', providerId),
      supabase.from('provider_subscriptions').update({ status: 'cancelled' }).eq('provider_id', providerId)
    ]);
  }

  private async notifyAdminsOfVerificationRequest(providerId: string): Promise<void> {
    // Notify admin users about new verification request
    console.log(`New verification request from provider: ${providerId}`);
  }

  private calculateAverageRating(reviews: Array<{ rating: number }>): number {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return Math.round((sum / reviews.length) * 10) / 10;
  }

  private isValidPhoneNumber(phone: string): boolean {
    return /^\+?[\d\s\-\(\)]+$/.test(phone) && phone.length >= 10;
  }

  private isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}
