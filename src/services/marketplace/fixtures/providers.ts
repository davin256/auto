import type { ProviderProfile } from '@/src/types/models';

export const providers: Readonly<ProviderProfile[]> = [
  {
    id: 'pp_001',
    user_id: 'usr_provider_001',
    business_name: 'Swift Auto Garage',
    business_type: 'Garage Services',
    verification_status: 'approved',
    documents: [],
    rating: 4.6,
    total_reviews: 128,
    city: 'San Jose',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'pp_002',
    user_id: 'usr_provider_002',
    business_name: 'Roadside Pros',
    business_type: 'Mobile Services',
    verification_status: 'pending',
    documents: [],
    rating: 4.3,
    total_reviews: 76,
    city: 'Austin',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];
