import type { Subscription } from '@/src/types/models';

export const subscriptions: Readonly<Subscription[]> = [
  {
    id: 'sub_pp_001',
    provider_id: 'pp_001',
    stripe_subscription_id: 'sub_12345',
    tier: 'professional',
    status: 'active',
    current_period_start: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    current_period_end: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'sub_pp_002',
    provider_id: 'pp_002',
    stripe_subscription_id: undefined,
    tier: 'basic',
    status: 'inactive',
    current_period_start: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    current_period_end: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];
