export interface User {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string;
  avatar_url?: string;
  role: 'guest' | 'client' | 'provider';
  created_at: string;
  updated_at: string;
}

export interface UserProfile extends User {
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
}
// ProviderProfile moved to src/models/ProviderProfile.ts to align with marketplace schema
