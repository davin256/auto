import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { Provider, StateProvider, ProviderState } from './types';
import { providerRegistry } from './ProviderRegistry';

// Context for provider scope
const ProviderScopeContext = createContext<{
  registry: typeof providerRegistry;
  overrides?: Map<string, any>;
} | null>(null);

// Provider Scope Component
interface ProviderScopeProps {
  children: React.ReactNode;
  overrides?: Record<string, any>;
}

export const ProviderScope: React.FC<ProviderScopeProps> = ({ children, overrides }) => {
  const overrideMap = overrides ? new Map(Object.entries(overrides)) : undefined;

  return (
    <ProviderScopeContext.Provider value={{ registry: providerRegistry, overrides: overrideMap }}>
      {children}
    </ProviderScopeContext.Provider>
  );
};

// Hook to use a provider's value
export function useProvider<T>(provider: Provider<T>): ProviderState<T> & { data: T } {
  const context = useContext(ProviderScopeContext);
  const [state, setState] = useState<ProviderState<T>>(provider.getState());
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    // Check for override first
    if (context?.overrides?.has(provider.key)) {
      const overrideValue = context.overrides.get(provider.key);
      setState({
        data: overrideValue,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      });
      return;
    }

    // Subscribe to provider changes
    const unsubscribe = provider.subscribe((newState) => {
      if (mountedRef.current) {
        setState(newState);
      }
    });

    // Initial load if no data
    if (state.data === undefined && !state.loading) {
      provider.get().catch(error => {
        if (mountedRef.current) {
          console.error(`Error loading provider ${provider.key}:`, error);
        }
      });
    }

    return unsubscribe;
  }, [provider, context]);

  return {
    ...state,
    data: state.data as T, // Type assertion since we ensure data exists
  };
}

// Hook specifically for state providers with setter
export function useProviderState<T>(provider: StateProvider<T>): [T, (value: T | ((prev: T) => T)) => void] {
  const state = useProvider(provider);

  const setValue = (value: T | ((prev: T) => T)) => {
    provider.set(value);
  };

  return [state.data, setValue];
}

// Hook for provider value only (without loading/error states)
export function useProviderValue<T>(provider: Provider<T>): T | undefined {
  const state = useProvider(provider);
  return state.data;
}

// Hook for async provider operations
export function useProviderAsync<T>(provider: Provider<T>) {
  const state = useProvider(provider);

  const refresh = async () => {
    try {
      await provider.refresh();
    } catch (error) {
      console.error(`Error refreshing provider ${provider.key}:`, error);
    }
  };

  const invalidate = () => {
    provider.invalidate();
  };

  return {
    ...state,
    refresh,
    invalidate,
  };
}

// Hook for conditional provider loading
export function useProviderWhen<T>(
  provider: Provider<T>,
  condition: boolean
): ProviderState<T> & { data: T | undefined } {
  const [state, setState] = useState<ProviderState<T>>(provider.getState());
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!condition) {
      return;
    }

    const unsubscribe = provider.subscribe((newState) => {
      if (mountedRef.current) {
        setState(newState);
      }
    });

    // Load data if condition is met and no data exists
    if (state.data === undefined && !state.loading) {
      provider.get().catch(error => {
        if (mountedRef.current) {
          console.error(`Error loading conditional provider ${provider.key}:`, error);
        }
      });
    }

    return unsubscribe;
  }, [provider, condition]);

  return {
    ...state,
    data: state.data,
  };
}

// Development helpers
export function useProviderDebug() {
  const context = useContext(ProviderScopeContext);

  return {
    listProviders: () => context?.registry.listProviders() || [],
    getProviderState: (key: string) => context?.registry.getProviderState(key),
    invalidateAll: () => context?.registry.invalidateAll(),
  };
}