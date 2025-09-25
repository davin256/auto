import React from 'react';
import { AutoSwiftLoader } from './AutoSwiftLoader';

interface LoaderPresetProps {
  loading: boolean;
  children?: React.ReactNode;
}

/**
 * Preset loader configurations for common use cases
 * These provide consistent loading experiences across the app
 */

// App initialization loader (splash screen style)
export const AppInitLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="fullscreen"
    size="large"
    text="Initializing Auto Swift"
    subText="Setting up your automotive experience..."
    showBranding={true}
    showAnimatedBackground={true}
  >
    {children}
  </AutoSwiftLoader>
);

// Authentication loaders
export const LoginLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Signing you in..."
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

export const SignupLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Creating your account..."
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Data loading loaders
export const DataLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="default"
    size="medium"
    text="Loading data..."
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

export const ListLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="inline"
    size="small"
    text="Loading items..."
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Service-specific loaders
export const BookingLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Processing your booking..."
    subText="Please wait while we confirm availability"
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

export const PaymentLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="fullscreen"
    size="medium"
    text="Processing payment..."
    subText="Please do not close this screen"
    showBranding={true}
  >
    {children}
  </AutoSwiftLoader>
);

export const ServiceSearchLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Finding services..."
    subText="Searching for the best automotive providers"
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Upload loaders
export const ImageUploadLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Uploading image..."
    subText="Please wait while we process your image"
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

export const DocumentUploadLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Uploading document..."
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Form submission loaders
export const FormSubmissionLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Submitting..."
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Profile update loaders
export const ProfileUpdateLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Updating profile..."
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Message sending loader
export const MessageSendingLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="minimal"
    size="small"
    text="Sending..."
  >
    {children}
  </AutoSwiftLoader>
);

// Page transition loader
export const PageTransitionLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="minimal"
    size="small"
    text="Loading..."
  >
    {children}
  </AutoSwiftLoader>
);

// Provider-specific loaders
export const ProviderDashboardLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="default"
    size="medium"
    text="Loading dashboard..."
    subText="Preparing your business insights"
    showBranding={true}
  >
    {children}
  </AutoSwiftLoader>
);

export const EarningsLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="default"
    size="medium"
    text="Calculating earnings..."
    subText="Analyzing your revenue data"
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

export const AnalyticsLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="default"
    size="medium"
    text="Generating analytics..."
    subText="Processing your performance data"
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Client-specific loaders
export const ServiceBrowseLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="default"
    size="medium"
    text="Loading services..."
    subText="Finding the best automotive services for you"
    showBranding={true}
  >
    {children}
  </AutoSwiftLoader>
);

export const GarageSearchLoader: React.FC<LoaderPresetProps> = ({ loading, children }) => (
  <AutoSwiftLoader
    loading={loading}
    variant="overlay"
    size="medium"
    text="Finding garages..."
    subText="Locating nearby automotive services"
    showBranding={false}
  >
    {children}
  </AutoSwiftLoader>
);

// Export all presets for easy importing
export const LoaderPresets = {
  AppInit: AppInitLoader,
  Login: LoginLoader,
  Signup: SignupLoader,
  Data: DataLoader,
  List: ListLoader,
  Booking: BookingLoader,
  Payment: PaymentLoader,
  ServiceSearch: ServiceSearchLoader,
  ImageUpload: ImageUploadLoader,
  DocumentUpload: DocumentUploadLoader,
  FormSubmission: FormSubmissionLoader,
  ProfileUpdate: ProfileUpdateLoader,
  MessageSending: MessageSendingLoader,
  PageTransition: PageTransitionLoader,
  ProviderDashboard: ProviderDashboardLoader,
  Earnings: EarningsLoader,
  Analytics: AnalyticsLoader,
  ServiceBrowse: ServiceBrowseLoader,
  GarageSearch: GarageSearchLoader,
};

export default LoaderPresets;