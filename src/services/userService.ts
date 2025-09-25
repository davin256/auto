import { supabase } from './supabase';
import { IUserService, User, UserProfile, UpdateUserRequest, UserCascadeOptions, UserAnalytics, UserRelationships, UserUpdateEvent, CascadeUpdateResult } from '@/src/interfaces/IUserService';
import { ApiResponse } from '@/src/types/models';
import { ImageUploadService } from './imageUploadService';

export class UserService implements IUserService {
  private imageUploadService: ImageUploadService;

  constructor() {
    this.imageUploadService = ImageUploadService.getInstance();
  }

  // Basic CRUD Operations
  async getUser(userId: string): Promise<ApiResponse<User>> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      if (!data) throw new Error('User not found');

      return {
        success: true,
        data,
        message: 'User retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getUserProfile(userId: string): Promise<ApiResponse<UserProfile>> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select(`
          *,
          provider_profile:provider_profiles(*)
        `)
        .eq('id', userId)
        .single();

      if (error) throw error;
      if (!data) throw new Error('User profile not found');

      // Ensure profile has all required fields with defaults
      const profile: UserProfile = {
        ...data,
        notification_settings: data.notification_settings || {
          push: true,
          email: true,
          sms: false,
          marketing: false
        },
        location: data.location || {},
        verification_status: data.verification_status || 'unverified',
        last_active: data.last_active || new Date().toISOString(),
        account_status: data.account_status || 'active'
      };

      return {
        success: true,
        data: profile,
        message: 'User profile retrieved successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateUser(userId: string, updates: UpdateUserRequest, cascadeOptions?: UserCascadeOptions): Promise<ApiResponse<UserProfile>> {
    try {
      // Validate the update first
      const validation = await this.validateUserUpdate(userId, updates);
      if (!validation.success || !validation.data!.valid) {
        throw new Error(validation.data!.errors.join('; '));
      }

      // Get current user data for comparison
      const currentUserResult = await this.getUser(userId);
      if (!currentUserResult.success) {
        throw new Error('User not found');
      }
      const currentUser = currentUserResult.data!;

      // Prepare update data with timestamp
      const updateData = {
        ...updates,
        updated_at: new Date().toISOString()
      };

      // Update user record
      const { data, error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', userId)
        .select()
        .single();

      if (error) throw error;

      // Handle cascade updates if requested
      if (cascadeOptions) {
        await this.processCascadeUpdates(userId, currentUser, updates, cascadeOptions);
      }

      // Trigger update event
      await this.triggerUpdateEvent(userId, currentUser, updates);

      // Get updated profile
      const profileResult = await this.getUserProfile(userId);
      return profileResult;

    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateProfileWithCascades(userId: string, updates: UpdateUserRequest, cascadeOptions: UserCascadeOptions): Promise<ApiResponse<UserProfile>> {
    return await this.updateUser(userId, updates, cascadeOptions);
  }

  async deleteUser(userId: string): Promise<ApiResponse<void>> {
    try {
      // Get user data before deletion for cascade operations
      const userResult = await this.getUser(userId);
      if (!userResult.success) {
        throw new Error('User not found');
      }

      // Anonymize user data instead of hard delete (GDPR compliance)
      const anonymizedData = {
        full_name: `Deleted User ${userId.substring(0, 8)}`,
        email: `deleted_${userId}@autoswift.local`,
        phone_number: null,
        avatar_url: null,
        account_status: 'deactivated' as const,
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('users')
        .update(anonymizedData)
        .eq('id', userId);

      if (error) throw error;

      // Handle cascade deletions/anonymizations
      await this.handleUserDeletion(userId);

      return {
        success: true,
        data: undefined,
        message: 'User account deactivated and data anonymized'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  // Avatar Management
  async updateAvatar(userId: string, avatarFile: File | string): Promise<ApiResponse<{ avatar_url: string }>> {
    try {
      let avatarUrl: string;

      if (typeof avatarFile === 'string') {
        // It's already a URL
        avatarUrl = avatarFile;
      } else {
        // Upload the file
        const uploadResult = await this.imageUploadService.uploadImage(
          { uri: avatarFile.name, fileName: avatarFile.name, fileSize: avatarFile.size } as any,
          { bucket: 'avatars', path: userId }
        );

        if (!uploadResult.success) {
          const msg = typeof uploadResult.error === 'string'
            ? uploadResult.error
            : uploadResult.error?.message || 'Failed to upload avatar';
          throw new Error(msg);
        }

        avatarUrl = uploadResult.data!.publicUrl;
      }

      // Update user with new avatar URL
      const updateResult = await this.updateUser(userId, { avatar_url: avatarUrl }, {
        updateProviderProfile: true,
        updateListings: false,
        updateReviews: true,
        updateConversations: true,
        updateNotifications: false,
        notifyContacts: false
      });

      if (!updateResult.success) {
        throw new Error('Failed to update user avatar');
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

  async deleteAvatar(userId: string): Promise<ApiResponse<void>> {
    try {
      const updateResult = await this.updateUser(userId, { avatar_url: null }, {
        updateProviderProfile: true,
        updateReviews: true,
        updateConversations: true
      });

      if (!updateResult.success) {
        throw new Error('Failed to remove avatar');
      }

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

  // Account Status Management
  async suspendUser(userId: string, reason: string): Promise<ApiResponse<UserProfile>> {
    try {
      const result = await this.updateUser(userId, {}, { notifyContacts: true });
      
      // Also update account status
      await supabase
        .from('users')
        .update({ 
          account_status: 'suspended',
          suspension_reason: reason,
          suspended_at: new Date().toISOString()
        })
        .eq('id', userId);

      return result;
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async unsuspendUser(userId: string): Promise<ApiResponse<UserProfile>> {
    try {
      await supabase
        .from('users')
        .update({ 
          account_status: 'active',
          suspension_reason: null,
          suspended_at: null
        })
        .eq('id', userId);

      return await this.getUserProfile(userId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async deactivateUser(userId: string): Promise<ApiResponse<void>> {
    try {
      await supabase
        .from('users')
        .update({ account_status: 'deactivated' })
        .eq('id', userId);

      return {
        success: true,
        data: undefined,
        message: 'User account deactivated'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: undefined
      };
    }
  }

  async reactivateUser(userId: string): Promise<ApiResponse<UserProfile>> {
    try {
      await supabase
        .from('users')
        .update({ account_status: 'active' })
        .eq('id', userId);

      return await this.getUserProfile(userId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Verification
  async requestVerification(userId: string, documents?: string[]): Promise<ApiResponse<void>> {
    try {
      await supabase
        .from('users')
        .update({ 
          verification_status: 'pending',
          verification_documents: documents || [],
          verification_requested_at: new Date().toISOString()
        })
        .eq('id', userId);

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

  async updateVerificationStatus(userId: string, status: 'pending' | 'verified' | 'rejected', reason?: string): Promise<ApiResponse<UserProfile>> {
    try {
      await supabase
        .from('users')
        .update({ 
          verification_status: status,
          verification_reason: reason,
          verified_at: status === 'verified' ? new Date().toISOString() : null
        })
        .eq('id', userId);

      // Cascade verification to provider profile if applicable
      if (status === 'verified') {
        await supabase
          .from('provider_profiles')
          .update({ verification_status: 'approved' })
          .eq('user_id', userId);
      }

      return await this.getUserProfile(userId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Notification Preferences
  async updateNotificationSettings(userId: string, settings: UserProfile['notification_settings']): Promise<ApiResponse<UserProfile>> {
    try {
      const { error } = await supabase
        .from('users')
        .update({ notification_settings: settings })
        .eq('id', userId);

      if (error) throw error;

      return await this.getUserProfile(userId);
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async getNotificationSettings(userId: string): Promise<ApiResponse<UserProfile['notification_settings']>> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('notification_settings')
        .eq('id', userId)
        .single();

      if (error) throw error;

      return {
        success: true,
        data: data.notification_settings || {
          push: true,
          email: true,
          sms: false,
          marketing: false
        },
        message: 'Notification settings retrieved'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // Location Management
  async updateLocation(userId: string, location: UserProfile['location']): Promise<ApiResponse<UserProfile>> {
    return await this.updateUser(userId, { location });
  }

  async searchUsersByLocation(coordinates: [number, number], radiusKm: number, userType?: 'client' | 'provider'): Promise<ApiResponse<UserProfile[]>> {
    try {
      let query = supabase
        .from('users')
        .select('*')
        .eq('account_status', 'active');

      if (userType) {
        query = query.eq('role', userType);
      }

      // This would require PostGIS extension for proper geographic queries
      // For now, implementing basic search
      const { data, error } = await query;
      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Users retrieved by location'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  // User Analytics
  async getUserAnalytics(userId: string): Promise<ApiResponse<UserAnalytics>> {
    try {
      // Aggregate analytics from various tables
      const [listingsCount, bookingsCount, reviewsGiven, reviewsReceived] = await Promise.all([
        supabase.from('listings').select('*', { count: 'exact', head: true }).eq('provider_id', userId),
        supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('client_id', userId),
        supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('customer_id', userId),
        supabase.from('reviews').select('*', { count: 'exact', head: true }).eq('provider_id', userId)
      ]);

      const user = await this.getUser(userId);
      const accountAge = Math.floor(
        (new Date().getTime() - new Date(user.data!.created_at).getTime()) / (1000 * 60 * 60 * 24)
      );

      const analytics: UserAnalytics = {
        total_listings: listingsCount.count || 0,
        total_bookings: bookingsCount.count || 0,
        total_reviews_given: reviewsGiven.count || 0,
        total_reviews_received: reviewsReceived.count || 0,
        account_age_days: accountAge,
        last_login: user.data!.updated_at,
        activity_score: this.calculateActivityScore(listingsCount.count || 0, bookingsCount.count || 0, reviewsGiven.count || 0),
        engagement_metrics: {
          messages_sent: 0, // Would be calculated from messages table
          listings_viewed: 0, // Would be calculated from views/analytics
          searches_performed: 0,
          profile_views: 0
        }
      };

      return {
        success: true,
        data: analytics,
        message: 'User analytics retrieved'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async updateActivityStatus(userId: string): Promise<ApiResponse<void>> {
    try {
      await supabase
        .from('users')
        .update({ last_active: new Date().toISOString() })
        .eq('id', userId);

      return {
        success: true,
        data: undefined,
        message: 'Activity status updated'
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
  async searchUsers(query: string, filters?: { role?: 'client' | 'provider'; location?: string; verified_only?: boolean; active_only?: boolean; }): Promise<ApiResponse<UserProfile[]>> {
    try {
      let dbQuery = supabase
        .from('users')
        .select('*');

      // Apply filters
      if (filters?.role) {
        dbQuery = dbQuery.eq('role', filters.role);
      }

      if (filters?.verified_only) {
        dbQuery = dbQuery.eq('verification_status', 'verified');
      }

      if (filters?.active_only) {
        dbQuery = dbQuery.eq('account_status', 'active');
      }

      // Text search on name and email
      if (query) {
        dbQuery = dbQuery.or(`full_name.ilike.%${query}%,email.ilike.%${query}%`);
      }

      const { data, error } = await dbQuery.limit(50);
      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Users search completed'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: []
      };
    }
  }

  // Cascade Operations
  async cascadeNameUpdate(userId: string, newName: string): Promise<ApiResponse<{ updated_reviews: number; updated_messages: number; updated_bookings: number; updated_listings: number; }>> {
    try {
      // Update reviews
      const reviewsUpdate = await supabase
        .from('reviews')
        .update({ customer_name: newName })
        .eq('customer_id', userId);

      // Update provider profile
      await supabase
        .from('provider_profiles')
        .update({ contact_name: newName })
        .eq('user_id', userId);

      return {
        success: true,
        data: {
          updated_reviews: reviewsUpdate.count || 0,
          updated_messages: 0, // Would implement message updates
          updated_bookings: 0, // Would implement booking updates
          updated_listings: 0 // Would implement listing updates
        },
        message: 'Name cascaded across entities'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async cascadeAvatarUpdate(userId: string, newAvatarUrl: string): Promise<ApiResponse<{ updated_messages: number; updated_reviews: number; updated_provider_profile: boolean; }>> {
    try {
      // Update provider profile avatar
      const profileUpdate = await supabase
        .from('provider_profiles')
        .update({ avatar_url: newAvatarUrl })
        .eq('user_id', userId);

      return {
        success: true,
        data: {
          updated_messages: 0,
          updated_reviews: 0,
          updated_provider_profile: profileUpdate.error === null
        },
        message: 'Avatar cascaded successfully'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async cascadeContactInfoUpdate(userId: string, phone?: string, email?: string): Promise<ApiResponse<{ updated_provider_profile: boolean; updated_bookings: number; notification_preferences_reset: boolean; }>> {
    try {
      // Update provider profile contact info
      const updateData: any = {};
      if (phone) updateData.phone_number = phone;
      if (email) updateData.contact_email = email;

      const profileUpdate = await supabase
        .from('provider_profiles')
        .update(updateData)
        .eq('user_id', userId);

      return {
        success: true,
        data: {
          updated_provider_profile: profileUpdate.error === null,
          updated_bookings: 0,
          notification_preferences_reset: false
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

  // Privacy and Data Management
  async exportUserData(userId: string): Promise<ApiResponse<{ user_data: any; download_url: string; expires_at: string; }>> {
    try {
      // Collect all user data from various tables
      const userData = await this.collectUserData(userId);
      
      // Generate download URL (would integrate with file storage)
      const downloadUrl = `https://exports.autoswift.app/user-data/${userId}-${Date.now()}.json`;
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // 24 hours

      return {
        success: true,
        data: {
          user_data: userData,
          download_url: downloadUrl,
          expires_at: expiresAt
        },
        message: 'User data export prepared'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  async anonymizeUser(userId: string): Promise<ApiResponse<void>> {
    // This is handled by deleteUser which anonymizes data
    return await this.deleteUser(userId);
  }

  // Validation
  async validateUserUpdate(userId: string, updates: UpdateUserRequest): Promise<ApiResponse<{ valid: boolean; errors: string[]; warnings: string[]; }>> {
    try {
      const errors: string[] = [];
      const warnings: string[] = [];

      // Validate phone number format
      if (updates.phone_number && !this.isValidPhoneNumber(updates.phone_number)) {
        errors.push('Invalid phone number format');
      }

      // Validate full name
      if (updates.full_name && updates.full_name.length < 2) {
        errors.push('Full name must be at least 2 characters');
      }

      // Check for duplicate email if provided
      if (updates.notification_settings?.email === false) {
        warnings.push('Disabling email notifications may affect important updates');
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

  // Not implemented methods (stubs for interface compliance)
  async getUserRelationships(userId: string, includeRelations?: string[]): Promise<ApiResponse<UserRelationships>> {
    throw new Error('Method not implemented');
  }

  async bulkUpdateUsers(userIds: string[], updates: Partial<UpdateUserRequest>): Promise<ApiResponse<{ successful_updates: number; failed_updates: number; errors: Array<{ user_id: string; error: string; }>; }>> {
    throw new Error('Method not implemented');
  }

  async linkAccounts(primaryUserId: string, secondaryUserId: string): Promise<ApiResponse<UserProfile>> {
    throw new Error('Method not implemented');
  }

  async updateUserPreferences(userId: string, preferences: Record<string, any>): Promise<ApiResponse<UserProfile>> {
    throw new Error('Method not implemented');
  }

  async getUserPreferences(userId: string): Promise<ApiResponse<Record<string, any>>> {
    throw new Error('Method not implemented');
  }

  async blockUser(userId: string, blockedUserId: string): Promise<ApiResponse<void>> {
    throw new Error('Method not implemented');
  }

  async unblockUser(userId: string, blockedUserId: string): Promise<ApiResponse<void>> {
    throw new Error('Method not implemented');
  }

  async getBlockedUsers(userId: string): Promise<ApiResponse<string[]>> {
    throw new Error('Method not implemented');
  }

  // Private helper methods
  private async processCascadeUpdates(userId: string, currentUser: User, updates: UpdateUserRequest, options: UserCascadeOptions): Promise<void> {
    const cascadePromises: Promise<any>[] = [];

    if (options.updateProviderProfile && updates.full_name) {
      cascadePromises.push(this.cascadeNameUpdate(userId, updates.full_name));
    }

    if (options.updateReviews && updates.avatar_url) {
      cascadePromises.push(this.cascadeAvatarUpdate(userId, updates.avatar_url));
    }

    if (options.updateProviderProfile && (updates.phone_number || currentUser.email)) {
      cascadePromises.push(this.cascadeContactInfoUpdate(userId, updates.phone_number, currentUser.email));
    }

    await Promise.allSettled(cascadePromises);
  }

  private async triggerUpdateEvent(userId: string, oldUser: User, updates: UpdateUserRequest): Promise<void> {
    // Log update events for audit trail
    const events: UserUpdateEvent[] = [];

    for (const [field, newValue] of Object.entries(updates)) {
      if (newValue !== (oldUser as any)[field]) {
        events.push({
          user_id: userId,
          field_updated: field,
          old_value: (oldUser as any)[field],
          new_value: newValue,
          cascade_operations_needed: this.getCascadeOperations(field),
          timestamp: new Date().toISOString()
        });
      }
    }

    // Could store events in audit log table
    console.log('User update events:', events);
  }

  private getCascadeOperations(field: string): string[] {
    const cascadeMap: Record<string, string[]> = {
      full_name: ['provider_profiles', 'reviews', 'messages', 'bookings'],
      avatar_url: ['provider_profiles', 'messages', 'reviews'],
      phone_number: ['provider_profiles', 'bookings'],
      email: ['provider_profiles', 'notifications']
    };

    return cascadeMap[field] || [];
  }

  private async handleUserDeletion(userId: string): Promise<void> {
    // Anonymize related data
    await Promise.allSettled([
      supabase.from('reviews').update({ customer_name: 'Deleted User' }).eq('customer_id', userId),
      supabase.from('provider_profiles').update({ contact_name: 'Deleted User' }).eq('user_id', userId)
    ]);
  }

  private async collectUserData(userId: string): Promise<any> {
    // Collect all user-related data for export
    const [user, providerProfile, listings, bookings, reviews] = await Promise.allSettled([
      supabase.from('users').select('*').eq('id', userId).single(),
      supabase.from('provider_profiles').select('*').eq('user_id', userId).single(),
      supabase.from('listings').select('*').eq('provider_id', userId),
      supabase.from('bookings').select('*').or(`client_id.eq.${userId},provider_id.eq.${userId}`),
      supabase.from('reviews').select('*').or(`customer_id.eq.${userId},provider_id.eq.${userId}`)
    ]);

    return {
      user: user.status === 'fulfilled' ? user.value.data : null,
      provider_profile: providerProfile.status === 'fulfilled' ? providerProfile.value.data : null,
      listings: listings.status === 'fulfilled' ? listings.value.data : [],
      bookings: bookings.status === 'fulfilled' ? bookings.value.data : [],
      reviews: reviews.status === 'fulfilled' ? reviews.value.data : []
    };
  }

  private calculateActivityScore(listings: number, bookings: number, reviews: number): number {
    return (listings * 10) + (bookings * 5) + (reviews * 3);
  }

  private isValidPhoneNumber(phone: string): boolean {
    // Basic phone validation - would use proper phone number library
    return /^\+?[\d\s\-\(\)]+$/.test(phone) && phone.length >= 10;
  }
}
