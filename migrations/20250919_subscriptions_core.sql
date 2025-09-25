-- Subscription core tables: plans, provider subscriptions, payment methods
-- Use IF NOT EXISTS to avoid conflicts on repeated runs

-- Plans catalog
CREATE TABLE IF NOT EXISTS public.subscription_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  price_monthly numeric NOT NULL,
  price_yearly numeric,
  currency text NOT NULL DEFAULT 'USD',
  features text[] DEFAULT '{}',
  listing_limit integer NOT NULL DEFAULT 1,
  image_limit_per_listing integer NOT NULL DEFAULT 3,
  boost_credits integer NOT NULL DEFAULT 0,
  priority_support boolean NOT NULL DEFAULT false,
  analytics_access boolean NOT NULL DEFAULT false,
  verification_priority boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE INDEX IF NOT EXISTS subscription_plans_active_idx ON public.subscription_plans(active);
CREATE UNIQUE INDEX IF NOT EXISTS subscription_plans_slug_idx ON public.subscription_plans(slug);

-- Minimal payment methods table (optional joins in services)
CREATE TABLE IF NOT EXISTS public.payment_methods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('card','mobile_money','bank_transfer')),
  provider_name text NOT NULL DEFAULT 'flutterwave',
  external_id text,
  is_default boolean NOT NULL DEFAULT false,
  card_last4 text,
  card_brand text,
  mobile_number text,
  bank_name text,
  account_name text,
  expires_at timestamp with time zone,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE INDEX IF NOT EXISTS payment_methods_provider_idx ON public.payment_methods(provider_id);
CREATE INDEX IF NOT EXISTS payment_methods_active_idx ON public.payment_methods(active);
-- Ensure at most one default per provider
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='payment_methods_one_default_per_provider_idx'
  ) THEN
    CREATE UNIQUE INDEX payment_methods_one_default_per_provider_idx
      ON public.payment_methods(provider_id)
      WHERE is_default = true AND active = true;
  END IF;
END$$;

-- Provider subscriptions table (separate from legacy public.subscriptions)
CREATE TABLE IF NOT EXISTS public.provider_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  plan_id uuid NOT NULL REFERENCES public.subscription_plans(id) ON DELETE RESTRICT,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive','cancelled','suspended','past_due')),
  billing_cycle text NOT NULL DEFAULT 'monthly' CHECK (billing_cycle IN ('monthly','yearly')),
  current_period_start timestamp with time zone NOT NULL DEFAULT now(),
  current_period_end timestamp with time zone,
  trial_start timestamp with time zone,
  trial_end timestamp with time zone,
  cancelled_at timestamp with time zone,
  cancellation_reason text,
  auto_renew boolean NOT NULL DEFAULT true,
  next_billing_date timestamp with time zone,
  payment_method_id uuid REFERENCES public.payment_methods(id) ON DELETE SET NULL,
  flutterwave_subscription_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE INDEX IF NOT EXISTS provider_subscriptions_provider_idx ON public.provider_subscriptions(provider_id);
CREATE INDEX IF NOT EXISTS provider_subscriptions_status_idx ON public.provider_subscriptions(status);
CREATE INDEX IF NOT EXISTS provider_subscriptions_plan_idx ON public.provider_subscriptions(plan_id);

-- Enforce at most one active subscription per provider
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes WHERE schemaname='public' AND indexname='uniq_active_subscription_per_provider'
  ) THEN
    CREATE UNIQUE INDEX uniq_active_subscription_per_provider
      ON public.provider_subscriptions(provider_id)
      WHERE status = 'active';
  END IF;
END$$;

-- Seed basic plans if table empty
INSERT INTO public.subscription_plans (name, slug, description, price_monthly, price_yearly, currency, features, listing_limit, image_limit_per_listing, boost_credits, priority_support, analytics_access, verification_priority, active, sort_order)
SELECT * FROM (
  VALUES
    ('Basic', 'basic', 'Starter plan for new providers', 0, NULL, 'USD', ARRAY['1 listing','3 images/listing'], 1, 3, 0, false, false, false, true, 1),
    ('Professional', 'professional', 'For growing providers', 19.99, 199.00, 'USD', ARRAY['10 listings','10 images/listing','Priority verification'], 10, 10, 5, true, true, true, true, 2),
    ('Enterprise', 'enterprise', 'Unlimited scale and priority support', 49.99, 499.00, 'USD', ARRAY['Unlimited listings','Unlimited images','Priority support','Analytics'], -1, 50, 20, true, true, true, true, 3)
) AS t(name, slug, description, price_monthly, price_yearly, currency, features, listing_limit, image_limit_per_listing, boost_credits, priority_support, analytics_access, verification_priority, active, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.subscription_plans);

