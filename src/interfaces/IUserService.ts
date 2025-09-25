import { ApiResponse } from '@/src/types/models';

// User-related types
export interface User {
  id: string;
  email: string;
  role: 'client' | 'provider';
  full_name: string;
  phone_number?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface UserProfile extends User {
  preferences?: Record<string, any>;
  notification_settings?: {
    push: boolean;
    email: boolean;
    sms: boolean;
    marketing: boolean;
  };
  location?: {
    city?: string;
    country?: string;
    coordinates?: [number, number]; // [lat, lng]
  };
  verification_status: 'unverified' | 'pending' | 'verified';
  last_active: string;
  account_status: 'active' | 'suspended' | 'deactivated';
}

export interface UpdateUserRequest {
  full_name?: string;
  phone_number?: string;
  avatar_url?: string | null;
  preferences?: Record<string, any>;
  notification_settings?: {
    push?: boolean;
    email?: boolean;
    sms?: boolean;
    marketing?: boolean;
  };
  location?: {
    city?: string;
    country?: string;
    coordinates?: [number, number];
  };
}

export interface UserCascadeOptions {
  updateProviderProfile?: boolean;
  updateListings?: boolean;
  updateReviews?: boolean;
  updateConversations?: boolean;
  updateNotifications?: boolean;
  notifyContacts?: boolean;
}

export interface UserAnalytics {
  total_listings?: number;
  total_bookings: number;
  total_reviews_given: number;
  total_reviews_received?: number;
  account_age_days: number;
  last_login: string;
  activity_score: number;
  engagement_metrics: {
    messages_sent: number;
    listings_viewed: number;
    searches_performed: number;
    profile_views: number;
  };
}

export interface UserRelationships {
  provider_profile?: any; // ProviderProfile
  client_vehicles?: any[]; // Vehicle[]
  sent_messages?: any[]; // Message[]
  received_reviews?: any[]; // Review[]
  given_reviews?: any[]; // Review[]
  bookings_as_client?: any[]; // Booking[]
  bookings_as_provider?: any[]; // Booking[]
  listings?: any[]; // Listing[]
  notifications?: any[]; // Notification[]
}

export interface IUserService {
  // Basic CRUD Operations
  getUser(userId: string): Promise<ApiResponse<User>>;
  getUserProfile(userId: string): Promise<ApiResponse<UserProfile>>;
  updateUser(userId: string, updates: UpdateUserRequest, cascadeOptions?: UserCascadeOptions): Promise<ApiResponse<UserProfile>>;
  deleteUser(userId: string): Promise<ApiResponse<void>>;
  
  // Profile Management with Cascades
  updateProfileWithCascades(
    userId: string, 
    updates: UpdateUserRequest, 
    cascadeOptions: UserCascadeOptions
  ): Promise<ApiResponse<UserProfile>>;
  
  // Avatar Management
  updateAvatar(userId: string, avatarFile: File | string): Promise<ApiResponse<{ avatar_url: string }>>;
  deleteAvatar(userId: string): Promise<ApiResponse<void>>;
  
  // Account Status Management
  suspendUser(userId: string, reason: string): Promise<ApiResponse<UserProfile>>;
  unsuspendUser(userId: string): Promise<ApiResponse<UserProfile>>;
  deactivateUser(userId: string): Promise<ApiResponse<void>>;
  reactivateUser(userId: string): Promise<ApiResponse<UserProfile>>;
  
  // Verification
  requestVerification(userId: string, documents?: string[]): Promise<ApiResponse<void>>;
  updateVerificationStatus(userId: string, status: 'pending' | 'verified' | 'rejected', reason?: string): Promise<ApiResponse<UserProfile>>;
  
  // Notification Preferences
  updateNotificationSettings(userId: string, settings: UserProfile['notification_settings']): Promise<ApiResponse<UserProfile>>;
  getNotificationSettings(userId: string): Promise<ApiResponse<UserProfile['notification_settings']>>;
  
  // Location Management
  updateLocation(userId: string, location: UserProfile['location']): Promise<ApiResponse<UserProfile>>;
  searchUsersByLocation(coordinates: [number, number], radiusKm: number, userType?: 'client' | 'provider'): Promise<ApiResponse<UserProfile[]>>;
  
  // User Relationships and Analytics
  getUserRelationships(userId: string, includeRelations?: string[]): Promise<ApiResponse<UserRelationships>>;
  getUserAnalytics(userId: string): Promise<ApiResponse<UserAnalytics>>;
  updateActivityStatus(userId: string): Promise<ApiResponse<void>>;
  
  // Search and Discovery
  searchUsers(query: string, filters?: {
    role?: 'client' | 'provider';
    location?: string;
    verified_only?: boolean;
    active_only?: boolean;
  }): Promise<ApiResponse<UserProfile[]>>;
  
  // Cascade Update Operations
  cascadeNameUpdate(userId: string, newName: string): Promise<ApiResponse<{
    updated_reviews: number;
    updated_messages: number;
    updated_bookings: number;
    updated_listings: number;
  }>>;
  
  cascadeAvatarUpdate(userId: string, newAvatarUrl: string): Promise<ApiResponse<{
    updated_messages: number;
    updated_reviews: number;
    updated_provider_profile: boolean;
  }>>;
  
  cascadeContactInfoUpdate(userId: string, phone?: string, email?: string): Promise<ApiResponse<{
    updated_provider_profile: boolean;
    updated_bookings: number;
    notification_preferences_reset: boolean;
  }>>;
  
  // Privacy and Data Management
  exportUserData(userId: string): Promise<ApiResponse<{
    user_data: any;
    download_url: string;
    expires_at: string;
  }>>;
  
  anonymizeUser(userId: string): Promise<ApiResponse<void>>;
  
  // Bulk Operations (Admin)
  bulkUpdateUsers(userIds: string[], updates: Partial<UpdateUserRequest>): Promise<ApiResponse<{
    successful_updates: number;
    failed_updates: number;
    errors: Array<{ user_id: string; error: string }>;
  }>>;
  
  // Account Linking/Merging
  linkAccounts(primaryUserId: string, secondaryUserId: string): Promise<ApiResponse<UserProfile>>;
  
  // User Preferences
  updateUserPreferences(userId: string, preferences: Record<string, any>): Promise<ApiResponse<UserProfile>>;
  getUserPreferences(userId: string): Promise<ApiResponse<Record<string, any>>>;
  
  // Communication Preferences
  blockUser(userId: string, blockedUserId: string): Promise<ApiResponse<void>>;
  unblockUser(userId: string, blockedUserId: string): Promise<ApiResponse<void>>;
  getBlockedUsers(userId: string): Promise<ApiResponse<string[]>>;
  
  // User Validation
  validateUserUpdate(userId: string, updates: UpdateUserRequest): Promise<ApiResponse<{
    valid: boolean;
    errors: string[];
    warnings: string[];
  }>>;
}

// Event types for cascade operations
export interface UserUpdateEvent {
  user_id: string;
  field_updated: string;
  old_value: any;
  new_value: any;
  cascade_operations_needed: string[];
  timestamp: string;
}

export interface CascadeUpdateResult {
  success: boolean;
  entity: string;
  updated_count: number;
  errors?: string[];
}
