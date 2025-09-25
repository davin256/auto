import { StateProviderImpl } from './StateProviderImpl';
import { FutureProviderImpl } from './FutureProviderImpl';
import { StreamProviderImpl } from './StreamProviderImpl';
import { ComputedProviderImpl } from './ComputedProviderImpl';
import { Provider, StateProvider, ProviderConfig } from './types';
import { providerRegistry } from './ProviderRegistry';

// Factory functions for creating providers

export function createStateProvider<T>(
  key: string,
  initialValue: T,
  config?: ProviderConfig
): StateProvider<T> {
  const provider = new StateProviderImpl(key, initialValue, config);
  providerRegistry.register(provider);
  return provider;
}

export function createFutureProvider<T>(
  key: string,
  fetcher: () => Promise<T>,
  config?: ProviderConfig
): Provider<T> {
  const provider = new FutureProviderImpl(key, fetcher, config);
  providerRegistry.register(provider);
  return provider;
}

export function createStreamProvider<T>(
  key: string,
  streamSource: () => AsyncIterable<T> | ReadableStream<T>,
  config?: ProviderConfig
): Provider<T> {
  const provider = new StreamProviderImpl(key, streamSource, config);
  providerRegistry.register(provider);
  return provider;
}

export function createComputedProvider<T>(
  key: string,
  dependencies: Provider<any>[],
  computer: (...values: any[]) => T,
  config?: ProviderConfig
): Provider<T> {
  const provider = new ComputedProviderImpl(key, dependencies, computer, config);
  providerRegistry.register(provider);
  return provider;
}

// Helper to get existing provider
export function getProvider<T>(key: string): Provider<T> | undefined {
  return providerRegistry.get<T>(key);
}

// Helper to create or get existing provider
export function createOrGetStateProvider<T>(
  key: string,
  initialValue: T,
  config?: ProviderConfig
): StateProvider<T> {
  const existing = providerRegistry.get<T>(key);
  if (existing && 'set' in existing) {
    return existing as StateProvider<T>;
  }
  return createStateProvider(key, initialValue, config);
}

export function createOrGetFutureProvider<T>(
  key: string,
  fetcher: () => Promise<T>,
  config?: ProviderConfig
): Provider<T> {
  const existing = providerRegistry.get<T>(key);
  if (existing) {
    return existing;
  }
  return createFutureProvider(key, fetcher, config);
}