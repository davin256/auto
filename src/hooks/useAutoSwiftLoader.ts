import { useState, useCallback } from 'react';

export interface LoaderConfig {
  text?: string;
  subText?: string;
  variant?: 'default' | 'fullscreen' | 'overlay' | 'inline' | 'minimal';
  size?: 'small' | 'medium' | 'large';
  showBranding?: boolean;
  showAnimatedBackground?: boolean;
}

export interface LoaderState {
  isLoading: boolean;
  config: LoaderConfig;
}

export const useAutoSwiftLoader = (initialConfig: LoaderConfig = {}) => {
  const [loaderState, setLoaderState] = useState<LoaderState>({
    isLoading: false,
    config: {
      text: 'Loading...',
      variant: 'default',
      size: 'medium',
      showBranding: true,
      showAnimatedBackground: false,
      ...initialConfig,
    },
  });

  const showLoader = useCallback((config?: Partial<LoaderConfig>) => {
    setLoaderState(prev => ({
      isLoading: true,
      config: { ...prev.config, ...config },
    }));
  }, []);

  const hideLoader = useCallback(() => {
    setLoaderState(prev => ({ ...prev, isLoading: false }));
  }, []);

  const updateConfig = useCallback((config: Partial<LoaderConfig>) => {
    setLoaderState(prev => ({
      ...prev,
      config: { ...prev.config, ...config },
    }));
  }, []);

  // Convenience methods for common loader scenarios
  const showFullscreenLoader = useCallback((text?: string, subText?: string) => {
    showLoader({
      variant: 'fullscreen',
      text: text || 'Loading...',
      subText,
      showBranding: true,
      showAnimatedBackground: true,
    });
  }, [showLoader]);

  const showOverlayLoader = useCallback((text?: string) => {
    showLoader({
      variant: 'overlay',
      text: text || 'Please wait...',
      showBranding: false,
    });
  }, [showLoader]);

  const showInlineLoader = useCallback((text?: string) => {
    showLoader({
      variant: 'inline',
      text: text || 'Loading...',
      showBranding: false,
      size: 'small',
    });
  }, [showLoader]);

  const showMinimalLoader = useCallback((text?: string) => {
    showLoader({
      variant: 'minimal',
      text: text || 'Loading...',
      size: 'small',
    });
  }, [showLoader]);

  // Async operation wrapper
  const withLoader = useCallback(async <T>(
    asyncOperation: () => Promise<T>,
    config?: LoaderConfig
  ): Promise<T> => {
    showLoader(config);
    try {
      const result = await asyncOperation();
      return result;
    } finally {
      hideLoader();
    }
  }, [showLoader, hideLoader]);

  // Async operation wrapper with custom loading messages
  const withLoadingStates = useCallback(async <T>(
    asyncOperation: () => Promise<T>,
    states: {
      loading?: string;
      success?: string;
      error?: string;
      duration?: number; // Duration to show success message
    }
  ): Promise<T> => {
    const { loading = 'Loading...', success, error, duration = 1500 } = states;

    showLoader({ text: loading });

    try {
      const result = await asyncOperation();

      if (success) {
        updateConfig({ text: success });
        setTimeout(hideLoader, duration);
      } else {
        hideLoader();
      }

      return result;
    } catch (err) {
      if (error) {
        updateConfig({ text: error });
        setTimeout(hideLoader, duration);
      } else {
        hideLoader();
      }
      throw err;
    }
  }, [showLoader, updateConfig, hideLoader]);

  return {
    // State
    isLoading: loaderState.isLoading,
    config: loaderState.config,

    // Basic controls
    showLoader,
    hideLoader,
    updateConfig,

    // Convenience methods
    showFullscreenLoader,
    showOverlayLoader,
    showInlineLoader,
    showMinimalLoader,

    // Async wrappers
    withLoader,
    withLoadingStates,
  };
};

export default useAutoSwiftLoader;