import type { PriceType, ListingStatus } from '@/src/types/marketplace';
import type { Location } from './Booking';

export interface Listing {
  id: string;
  provider_id: string;
  category_id: string;
  title: string;
  description: string;
  price?: number;
  price_type: PriceType;
  images?: string[];
  location?: string | Location;
  status: ListingStatus;
  views: number;
  contacts: number;
  created_at: string;
  updated_at: string;
}
