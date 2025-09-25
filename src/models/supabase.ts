export type UserRole = 'client' | 'provider';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  phone_number: string;
   avatar_url?: string;
  created_at: string;
}

export interface Vehicle {
  id: string;
  user_id: string;
  model: string;
  year: number;
  color: string;
  images: string[];
  created_at: string;
}

export interface ServiceProvider {
  id: string;
  user_id: string;
  business_name: string;
  description: string;
  certification_docs: string[];
  average_rating: number;
  total_ratings: number;
  created_at: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface ServiceItem {
  id: string;
  category_id: string;
  provider_id: string;
  name: string;
  description: string;
  price: number;
  created_at: string;
}

export interface Booking {
  id: string;
  client_id: string;
  provider_id: string;
  service_item_id: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    booking_date: string; 
    created_at: string;
  scheduled_for: string;
}

export interface Rating {
  id: string;
  booking_id: string;
  client_id: string;
  provider_id: string;
  rating: number;
  comment: string;
  created_at: string;
}

// create or replace view public.v_provider_booking_details as
// select
//   b.*,
//   si.name                as service_name,
//   ps.price               as price
// from public.bookings b
// join public.service_items        si on si.id = b.service_item_id
// left join public.provider_services ps
//        on ps.service_item_id = b.service_item_id
//       and ps.provider_id    = b.provider_id;
