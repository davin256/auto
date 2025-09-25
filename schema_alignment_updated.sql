-- =====================================================
-- UPDATED SCHEMA ALIGNMENT FOR AUTO SWIFT
-- Align database schema with new TypeScript interfaces
-- EXCLUDES notifications table (already aligned)
-- =====================================================

-- USERS TABLE - Add missing fields for new interfaces
ALTER TABLE public.users
ADD COLUMN IF NOT EXISTS avatar_url TEXT,
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();

COMMENT ON COLUMN public.users.avatar_url IS 'URL to user profile avatar image';
COMMENT ON COLUMN public.users.updated_at IS 'Timestamp of last profile update';

-- CATEGORIES TABLE - Add image support
ALTER TABLE public.categories
ADD COLUMN IF NOT EXISTS image_url TEXT;

COMMENT ON COLUMN public.categories.image_url IS 'URL to category banner/icon image';

-- PROVIDER_PROFILES TABLE - Add image fields and documents
ALTER TABLE public.provider_profiles
ADD COLUMN IF NOT EXISTS logo_url TEXT,
ADD COLUMN IF NOT EXISTS cover_image_url TEXT,
ADD COLUMN IF NOT EXISTS documents JSONB DEFAULT '[]'::jsonb;

COMMENT ON COLUMN public.provider_profiles.logo_url IS 'URL to business logo image';
COMMENT ON COLUMN public.provider_profiles.cover_image_url IS 'URL to business cover/banner image';
COMMENT ON COLUMN public.provider_profiles.documents IS 'Array of verification documents';

-- SERVICE_CATEGORIES TABLE - Add image support
ALTER TABLE public.service_categories
ADD COLUMN IF NOT EXISTS image_url TEXT;

COMMENT ON COLUMN public.service_categories.image_url IS 'URL to service category image';

-- RATINGS TABLE - Add images support for reviews with photos
ALTER TABLE public.ratings
ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}';

COMMENT ON COLUMN public.ratings.images IS 'Array of image URLs attached to rating/review';

-- BOOKINGS TABLE - Add updated_at if missing
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();

COMMENT ON COLUMN public.bookings.updated_at IS 'Timestamp of last booking update';

-- CLIENT_VEHICLES TABLE - Ensure images column exists and is properly typed
-- (Already has images ARRAY DEFAULT '{}' from schema, but ensure it's TEXT[])
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'client_vehicles'
        AND column_name = 'images'
        AND data_type = 'ARRAY'
    ) THEN
        ALTER TABLE public.client_vehicles
        ADD COLUMN images TEXT[] DEFAULT '{}';
    END IF;
END $$;

COMMENT ON COLUMN public.client_vehicles.images IS 'Array of vehicle image URLs';

-- =====================================================
-- PERFORMANCE INDEXES FOR NEW SERVICES
-- =====================================================

-- Booking service indexes
CREATE INDEX IF NOT EXISTS idx_bookings_client_status ON public.bookings(client_id, status);
CREATE INDEX IF NOT EXISTS idx_bookings_provider_status ON public.bookings(provider_id, status);
CREATE INDEX IF NOT EXISTS idx_bookings_service_item ON public.bookings(service_item_id);
CREATE INDEX IF NOT EXISTS idx_bookings_vehicle ON public.bookings(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON public.bookings(booking_date);
CREATE INDEX IF NOT EXISTS idx_bookings_updated ON public.bookings(updated_at DESC);

-- Rating service indexes
CREATE INDEX IF NOT EXISTS idx_ratings_provider ON public.ratings(provider_id);
CREATE INDEX IF NOT EXISTS idx_ratings_client ON public.ratings(client_id);
CREATE INDEX IF NOT EXISTS idx_ratings_booking ON public.ratings(booking_id);
CREATE INDEX IF NOT EXISTS idx_ratings_provider_rating ON public.ratings(provider_id, rating);

-- Client vehicle indexes
CREATE INDEX IF NOT EXISTS idx_client_vehicles_user ON public.client_vehicles(user_id);
CREATE INDEX IF NOT EXISTS idx_client_vehicles_model ON public.client_vehicles(model);
CREATE INDEX IF NOT EXISTS idx_client_vehicles_year ON public.client_vehicles(year);

-- Provider services indexes
CREATE INDEX IF NOT EXISTS idx_provider_services_provider ON public.provider_services(provider_id);
CREATE INDEX IF NOT EXISTS idx_provider_services_service_item ON public.provider_services(service_item_id);
CREATE INDEX IF NOT EXISTS idx_provider_services_available ON public.provider_services(is_available) WHERE is_available = true;
CREATE INDEX IF NOT EXISTS idx_provider_services_price ON public.provider_services(price);
CREATE INDEX IF NOT EXISTS idx_provider_services_provider_available ON public.provider_services(provider_id, is_available);

-- Service items indexes
CREATE INDEX IF NOT EXISTS idx_service_items_category ON public.service_items(category_id);
CREATE INDEX IF NOT EXISTS idx_service_items_name ON public.service_items(name);
CREATE INDEX IF NOT EXISTS idx_service_items_search ON public.service_items USING gin(to_tsvector('english', name || ' ' || description));

-- Service categories indexes
CREATE INDEX IF NOT EXISTS idx_service_categories_name ON public.service_categories(name);

-- Categories indexes
CREATE INDEX IF NOT EXISTS idx_categories_name ON public.categories(name);

-- Users indexes (for joins)
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);

-- Provider profiles indexes
CREATE INDEX IF NOT EXISTS idx_provider_profiles_user ON public.provider_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_provider_profiles_city ON public.provider_profiles(city);
CREATE INDEX IF NOT EXISTS idx_provider_profiles_status ON public.provider_profiles(verification_status);
CREATE INDEX IF NOT EXISTS idx_provider_profiles_rating ON public.provider_profiles(rating DESC);

-- =====================================================
-- UPDATE TRIGGERS FOR TIMESTAMP MANAGEMENT
-- =====================================================

-- Create or replace the updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers to tables that need them
DROP TRIGGER IF EXISTS update_users_updated_at ON public.users;
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_bookings_updated_at ON public.bookings;
CREATE TRIGGER update_bookings_updated_at
    BEFORE UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Provider profiles and listings already have updated_at triggers from original schema

-- =====================================================
-- DATA INTEGRITY AND CONSTRAINTS
-- =====================================================

-- Ensure rating values are within valid range
ALTER TABLE public.ratings
ADD CONSTRAINT IF NOT EXISTS ratings_rating_range CHECK (rating >= 1 AND rating <= 5);

-- Ensure vehicle years are reasonable
ALTER TABLE public.client_vehicles
ADD CONSTRAINT IF NOT EXISTS client_vehicles_year_range CHECK (year >= 1900 AND year <= EXTRACT(YEAR FROM now()) + 5);

-- Ensure provider service prices are positive
ALTER TABLE public.provider_services
ADD CONSTRAINT IF NOT EXISTS provider_services_price_positive CHECK (price > 0);

-- =====================================================
-- PERFORMANCE OPTIMIZATIONS
-- =====================================================

-- Analyze tables after schema changes for query planner
ANALYZE public.users;
ANALYZE public.bookings;
ANALYZE public.ratings;
ANALYZE public.client_vehicles;
ANALYZE public.provider_services;
ANALYZE public.service_items;
ANALYZE public.service_categories;
ANALYZE public.categories;
ANALYZE public.provider_profiles;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these to verify the changes worked:

-- Check users table structure
-- SELECT column_name, data_type, is_nullable, column_default
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'users'
-- ORDER BY ordinal_position;

-- Check ratings table for images column
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'ratings' AND column_name = 'images';

-- Check provider_profiles for new image columns
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'provider_profiles'
-- AND column_name IN ('logo_url', 'cover_image_url', 'documents');

-- Check indexes were created
-- SELECT indexname, tablename, indexdef
-- FROM pg_indexes
-- WHERE schemaname = 'public' AND tablename IN ('bookings', 'ratings', 'client_vehicles', 'provider_services')
-- ORDER BY tablename, indexname;

COMMIT;