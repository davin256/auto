import type { Review } from '@/src/types/models';

export const reviews: Readonly<Review[]> = [
  {
    id: 'rev_9001',
    listing_id: 'lst_1001',
    customer_id: 'usr_client_001',
    provider_id: 'pp_001',
    rating: 5,
    comment: 'Quick service and friendly staff.',
    created_at: new Date().toISOString(),
  },
  {
    id: 'rev_9002',
    listing_id: 'lst_2001',
    customer_id: 'usr_client_002',
    provider_id: 'pp_002',
    rating: 4,
    comment: 'Arrived fast, reasonable price.',
    created_at: new Date().toISOString(),
  },
];
