export interface Service {
  id: string;
  provider_id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  price: number;
  duration: number; // in minutes
  available: boolean;
  images?: string[];
  created_at: string;
  updated_at: string;
}

export type ServiceCategory = 'automotive' | 'maintenance' | 'emergency' | 'parts' | 'insurance';

export interface ServicePackage extends Service {
  included_services: string[];
  discount_percentage?: number;
}

export interface MarketplaceItem {
  id: string;
  seller_id: string;
  name: string;
  description: string;
  category: 'parts' | 'accessories' | 'tools';
  price: number;
  condition: 'new' | 'used' | 'refurbished';
  images: string[];
  availability: boolean;
  created_at: string;
}