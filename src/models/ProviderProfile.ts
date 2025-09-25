import type { VerificationStatus } from '@/src/types/marketplace';

export interface ProviderProfile {
  id: string;
  user_id: string;
  business_name: string;
  business_type?: string;
  verification_status: VerificationStatus;
  documents?: string[]; // URLs to uploaded documents
  rating?: number; // average rating
  created_at: string;
}
