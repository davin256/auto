export interface Booking {
  id: string;
  client_id: string;
  provider_id: string;
  service_type: ServiceType;
  status: BookingStatus;
  scheduled_date: string;
  scheduled_time: string;
  location: Location;
  price: number;
  description?: string;
  created_at: string;
  updated_at: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export type ServiceType = 'car_wash' | 'tow_truck' | 'mechanic' | 'tire_change' | 'battery_jump' | 'fuel_delivery';

export interface Location {
  address: string;
  latitude: number;
  longitude: number;
  city: string;
  state: string;
  zip_code: string;
}

export interface BookingHistory extends Booking {
  client_name: string;
  provider_name: string;
  provider_rating?: number;
}