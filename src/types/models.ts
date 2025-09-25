// Core domain models
export interface User {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string;
  role: 'client' | 'provider';
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image_url?: string;
  description: string;
  sample_items: string[];
  created_at: string;
}

export interface ProviderProfile {
  id: string;
  user_id: string;
  business_name: string;
  business_type: string;
  description?: string;
  phone_number?: string;
  address?: string;
  city: string;
  logo_url?: string;
  cover_image_url?: string;
  verification_status: 'pending' | 'approved' | 'rejected';
  documents?: any[];
  rating: number;
  total_reviews: number;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  provider_id: string;
  stripe_subscription_id?: string;
  tier: 'basic' | 'professional' | 'enterprise';
  status: 'active' | 'inactive' | 'cancelled';
  current_period_start: string;
  current_period_end: string;
  created_at: string;
  updated_at: string;
}

export interface Listing {
  id: string;
  provider_id: string;
  category_id: string;
  title: string;
  description: string;
  price?: number;
  price_type: 'fixed' | 'negotiable' | 'quote';
  images?: string[];
  location?: string | {
    address: string;
    city: string;
    state: string;
    zip_code: string;
    latitude: number;
    longitude: number;
  };
  status: 'pending' | 'active' | 'paused' | 'rejected';
  views: number;
  contacts: number;
  created_at: string;
  updated_at: string;
  
  // Relations (populated when needed)
  category?: Category;
  provider?: ProviderProfile & { user: User };
}

export interface Review {
  id: string;
  listing_id: string;
  customer_id: string;
  provider_id: string;
  rating: number;
  comment?: string;
  created_at: string;

  // Relations
  customer?: User;
  listing?: Listing;
}

export interface Booking {
  id: string;
  client_id: string;
  provider_id: string;
  service_item_id: string;
  vehicle_id: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  booking_date: string;
  created_at: string;
  updated_at?: string;

  // Relations (populated when needed)
  client?: User;
  provider?: User;
  service_item?: ServiceItem;
  vehicle?: ClientVehicle;
}

export interface Rating {
  id: string;
  booking_id: string;
  client_id: string;
  provider_id: string;
  rating: number; // 1-5
  comment?: string;
  images?: string[];
  created_at: string;

  // Relations
  booking?: Booking;
  client?: User;
  provider?: User;
}

export interface ClientVehicle {
  id: string;
  user_id: string;
  model: string;
  year: number;
  color: string;
  images?: string[];
  created_at: string;

  // Relations
  user?: User;
}

export interface ServiceItem {
  id: string;
  category_id: string;
  name: string;
  description: string;
  created_at: string;

  // Relations
  category?: ServiceCategory;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  image_url?: string;
  created_at: string;
}

export interface ProviderService {
  id: string;
  provider_id: string;
  service_item_id: string;
  price: number;
  is_available: boolean;
  created_at: string;

  // Relations
  provider?: User;
  service_item?: ServiceItem;
}

// Request/Response types
export interface CreateProviderRequest {
  businessName: string;
  businessType: string;
  description: string;
  phoneNumber: string;
  address: string;
  city: string;
  selectedPlan: string;
}

export interface CreateListingRequest {
  title: string;
  description: string;
  price?: number;
  priceType: 'fixed' | 'negotiable' | 'quote';
  categoryId: string;
  location?: string;
}

export interface SearchFilters {
  query?: string;
  categoryId?: string;
  priceMin?: number;
  priceMax?: number;
  location?: string;
  rating?: number;
}

export interface CreateBookingRequest {
  providerId: string;
  serviceItemId: string;
  vehicleId: string;
  bookingDate: string;
}

export interface CreateRatingRequest {
  bookingId: string;
  rating: number;
  comment?: string;
  images?: string[];
}

export interface CreateClientVehicleRequest {
  model: string;
  year: number;
  color: string;
  images?: string[];
}

export interface CreateProviderServiceRequest {
  serviceItemId: string;
  price: number;
  isAvailable?: boolean;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  // Allow services to omit data on failure or explicitly return null
  data?: T | null;
  // Standard error object, but support legacy string usage during migration
  error?: {
    message: string;
    code?: string;
  } | string;
  // Optional human-readable message used widely across services
  message?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ----- Phase 3: Scheduling, workflows, analytics -----

// Generic date range for queries
export interface DateRange {
  start: string; // ISO datetime
  end: string;   // ISO datetime
}

// Simple time slot representation
export interface TimeSlot {
  start: string; // ISO datetime
  end: string;   // ISO datetime
  available: boolean;
}

// Booking conflict shape
export interface BookingConflict {
  bookingId: string;
  overlapMinutes: number;
  booking: Booking;
}

// Bulk update result wrapper
export interface BulkUpdateResult {
  total: number;
  updated: number;
  failed: number;
  errors: Array<{ id: string; error: string }>;
}

// Booking metrics rollup
export interface BookingMetrics {
  total: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  completionRate: number;   // 0-100
  cancellationRate: number; // 0-100
  avgLeadTimeHours: number; // average hours between creation and booking_date
}

// Lightweight invoice model
export interface InvoiceItem {
  description: string;
  amount: number;
}

export interface Invoice {
  id: string;
  booking_id: string;
  provider_id: string;
  client_id: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  currency: string;
  issued_at: string;
  due_at?: string;
}

// Workflow related types
export type WorkflowAction = 'create' | 'confirm' | 'cancel' | 'complete' | 'reschedule';

export interface WorkflowResult {
  success: boolean;
  action: WorkflowAction;
  booking?: Booking | null;
  notes?: string;
}

// ----- Provider availability and calendar -----

export interface DayHours { open: string; close: string; closed: boolean }

export interface ProviderAvailability {
  business_hours: Record<string, DayHours>; // keys: monday..sunday
  time_off: Array<{ id?: string; start: string; end: string; reason?: string }>; // ISO
}

export type AvailabilityUpdate = ProviderAvailability['business_hours'];

export interface CalendarDay {
  date: string; // YYYY-MM-DD
  bookings: number;
  available: boolean;
  time_off?: boolean;
}

export interface CalendarData {
  month: string; // YYYY-MM
  days: CalendarDay[];
}

export interface CompetitorSummary {
  count: number;
  avg_rating: number;
  top_cities: Array<{ city: string; count: number }>;
}

export interface CompetitorInfo {
  provider_user_id: string;
  business_name: string;
  city?: string;
  rating: number;
  total_reviews: number;
  listings: number;
}

export interface CompetitorAnalysis {
  competitors: CompetitorInfo[];
  summary: CompetitorSummary;
}

export interface BusinessRecommendation {
  id: string;
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
}

export interface BusinessRecommendations {
  recommendations: BusinessRecommendation[];
  generated_at: string;
}

export interface ExportData {
  url: string;
  expires_at: string;
}

export interface OnboardingStatus {
  provider_id: string;
  status: 'pending' | 'in_progress' | 'completed';
  steps_completed: string[];
  next_step?: string;
}

export type DisputeAction = 'open' | 'investigate' | 'resolve' | 'refund';

export interface DisputeResult {
  dispute_id: string;
  status: 'opened' | 'in_progress' | 'resolved' | 'refunded' | 'rejected';
  actions: string[];
}

export interface PaymentResult {
  payment_id: string;
  status: 'processed' | 'failed' | 'pending';
  amount?: number;
  currency?: string;
}
