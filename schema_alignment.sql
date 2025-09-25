-- =====================================================
-- COMPREHENSIVE SCHEMA ALIGNMENT FOR AUTO SWIFT
-- Align database schema with TypeScript models/types
-- =====================================================

-- NOTIFICATIONS TABLE - Add missing columns
ALTER TABLE public.notifications
ADD COLUMN IF NOT EXISTS title TEXT,
ADD COLUMN IF NOT EXISTS read_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS action_text TEXT,
ADD COLUMN IF NOT EXISTS priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
ADD COLUMN IF NOT EXISTS expires_at TIMESTAMP WITH TIME ZONE;

-- Update existing notifications to have a title (use first part of message)
UPDATE public.notifications
SET title = CASE
  WHEN LENGTH(message) > 50 THEN LEFT(message, 47) || '...'
  ELSE message
END
WHERE title IS NULL;

-- Convert boolean read to read_at timestamp for already read notifications
UPDATE public.notifications
SET read_at = created_at
WHERE read = true AND read_at IS NULL;

-- Add comments for documentation
COMMENT ON COLUMN public.notifications.title IS 'Notification title/subject line';
COMMENT ON COLUMN public.notifications.read_at IS 'Timestamp when notification was read (NULL = unread)';
COMMENT ON COLUMN public.notifications.action_text IS 'Text for action button (e.g. "View Booking")';
COMMENT ON COLUMN public.notifications.priority IS 'Notification priority level';
COMMENT ON COLUMN public.notifications.expires_at IS 'When notification expires (NULL = never expires)';

-- Keep the old boolean 'read' column for backward compatibility but make it computed
-- Update the read column based on read_at
UPDATE public.notifications
SET read = (read_at IS NOT NULL);

-- USERS TABLE - Add missing avatar_url if not exists
ALTER TABLE public.users
ADD COLUMN IF NOT EXISTS avatar_url TEXT;

COMMENT ON COLUMN public.users.avatar_url IS 'URL to user profile avatar image';

-- PUSH_TOKENS TABLE - Ensure all expected columns exist
-- (Already has all needed columns based on schema)

-- MESSAGE_STATUS TABLE - Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_message_status_message_user ON public.message_status(message_id, user_id);
CREATE INDEX IF NOT EXISTS idx_message_status_user_status ON public.message_status(user_id, status);

-- NOTIFICATIONS TABLE - Add performance indexes
CREATE INDEX IF NOT EXISTS idx_notifications_user_read ON public.notifications(user_id, read_at) WHERE read_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_notifications_user_type ON public.notifications(user_id, type);
CREATE INDEX IF NOT EXISTS idx_notifications_expires ON public.notifications(expires_at) WHERE expires_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_notifications_priority ON public.notifications(priority) WHERE priority IN ('high', 'urgent');

-- CONVERSATIONS TABLE - Add indexes for messaging performance
CREATE INDEX IF NOT EXISTS idx_conversations_last_message ON public.conversations(last_message_at DESC);
CREATE INDEX IF NOT EXISTS idx_conversations_type ON public.conversations(type);

-- CONVERSATION_PARTICIPANTS TABLE - Add indexes
CREATE INDEX IF NOT EXISTS idx_conversation_participants_user ON public.conversation_participants(user_id);
CREATE INDEX IF NOT EXISTS idx_conversation_participants_conversation ON public.conversation_participants(conversation_id);
CREATE INDEX IF NOT EXISTS idx_conversation_participants_last_read ON public.conversation_participants(last_read_at);

-- MESSAGES TABLE - Add indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_messages_conversation_created ON public.messages(conversation_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON public.messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_type ON public.messages(message_type);
CREATE INDEX IF NOT EXISTS idx_messages_content_search ON public.messages USING GIN (content_vector);

-- Update RLS policies to work with new columns (if RLS is enabled)
-- Note: This assumes RLS policies exist, if not these will be ignored

-- BOOKINGS TABLE - Add missing updated_at column if needed
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();

-- Add trigger to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply trigger to tables with updated_at
DROP TRIGGER IF EXISTS update_bookings_updated_at ON public.bookings;
CREATE TRIGGER update_bookings_updated_at
    BEFORE UPDATE ON public.bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_notifications_updated_at ON public.notifications;
-- Don't add updated_at to notifications as it's not needed

-- LISTINGS TABLE already has updated_at with trigger

-- =====================================================
-- DATA INTEGRITY FIXES
-- =====================================================

-- Fix any orphaned records or invalid data
-- Update notification priorities that might be NULL
UPDATE public.notifications
SET priority = 'normal'
WHERE priority IS NULL;

-- Ensure all notifications have a type
UPDATE public.notifications
SET type = 'system_updates'
WHERE type IS NULL OR type = '';

-- Set default title for notifications that still don't have one
UPDATE public.notifications
SET title = 'Notification'
WHERE title IS NULL OR title = '';

-- =====================================================
-- PERFORMANCE OPTIMIZATIONS
-- =====================================================

-- Analyze tables after schema changes for query planner
ANALYZE public.notifications;
ANALYZE public.messages;
ANALYZE public.conversations;
ANALYZE public.conversation_participants;
ANALYZE public.users;
ANALYZE public.push_tokens;

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================
-- Run these to verify the changes worked:

-- Check notifications table structure
-- SELECT column_name, data_type, is_nullable, column_default
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'notifications'
-- ORDER BY ordinal_position;

-- Check for notifications without required fields
-- SELECT COUNT(*) as missing_title FROM public.notifications WHERE title IS NULL;
-- SELECT COUNT(*) as total_notifications FROM public.notifications;
-- SELECT COUNT(*) as read_notifications FROM public.notifications WHERE read_at IS NOT NULL;

COMMIT;