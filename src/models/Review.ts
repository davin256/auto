export interface Review {
  id: string;
  listing_id: string;
  customer_id: string;
  provider_id: string;
  rating: number; // 1-5
  comment?: string;
  created_at: string;
}

