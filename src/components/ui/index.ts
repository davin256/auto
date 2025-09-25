// Auto Swift Loader Components and Utilities
export { AutoSwiftLoader } from './AutoSwiftLoader';
export type { LoaderVariant, LoaderSize } from './AutoSwiftLoader';

export { WithAutoSwiftLoader } from './WithAutoSwiftLoader';

export { LoaderPresets } from './LoaderPresets';
export {
  AppInitLoader,
  LoginLoader,
  SignupLoader,
  DataLoader,
  ListLoader,
  BookingLoader,
  PaymentLoader,
  ServiceSearchLoader,
  ImageUploadLoader,
  DocumentUploadLoader,
  FormSubmissionLoader,
  ProfileUpdateLoader,
  MessageSendingLoader,
  PageTransitionLoader,
  ProviderDashboardLoader,
  EarningsLoader,
  AnalyticsLoader,
  ServiceBrowseLoader,
  GarageSearchLoader,
} from './LoaderPresets';

export { useAutoSwiftLoader } from '../../hooks/useAutoSwiftLoader';
export type { LoaderConfig, LoaderState } from '../../hooks/useAutoSwiftLoader';

// Re-export existing UI components if they exist
export { Button } from './Button';
export { Card } from './Card';
export { Input } from './Input';
export { StarRating } from './StarRating';
export { StatusBadge } from './StatusBadge';