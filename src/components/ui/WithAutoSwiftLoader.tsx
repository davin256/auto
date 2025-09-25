import React from 'react';
import { AutoSwiftLoader, LoaderVariant, LoaderSize } from './AutoSwiftLoader';

interface WithAutoSwiftLoaderProps {
  loading: boolean;
  variant?: LoaderVariant;
  size?: LoaderSize;
  text?: string;
  subText?: string;
  showBranding?: boolean;
  showAnimatedBackground?: boolean;
  children?: React.ReactNode;
}

/**
 * Higher-order component that wraps content with Auto Swift Loader
 * Use this when you want to show/hide loading state over existing content
 */
export const WithAutoSwiftLoader: React.FC<WithAutoSwiftLoaderProps> = ({
  loading,
  variant = 'overlay',
  size = 'medium',
  text = 'Loading...',
  subText,
  showBranding = false,
  showAnimatedBackground = false,
  children,
}) => {
  if (variant === 'inline' || variant === 'overlay') {
    return (
      <AutoSwiftLoader
        loading={loading}
        variant={variant}
        size={size}
        text={text}
        subText={subText}
        showBranding={showBranding}
        showAnimatedBackground={showAnimatedBackground}
      >
        {children}
      </AutoSwiftLoader>
    );
  }

  // For fullscreen, default, and minimal variants
  return loading ? (
    <AutoSwiftLoader
      loading={loading}
      variant={variant}
      size={size}
      text={text}
      subText={subText}
      showBranding={showBranding}
      showAnimatedBackground={showAnimatedBackground}
    />
  ) : (
    <>{children}</>
  );
};

export default WithAutoSwiftLoader;