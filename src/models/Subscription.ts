import type { SubscriptionTier, SubscriptionStatus } from '@/src/types/payments';

export interface Subscription {
  id: string;
  provider_id: string;
  stripe_subscription_id?: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  current_period_end: string; // ISO date string
  created_at: string;
}
