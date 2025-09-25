import { Provider, ProviderRegistry as IProviderRegistry } from './types';

class ProviderRegistryImpl implements IProviderRegistry {
  private providers = new Map<string, Provider<any>>();
  private static instance: ProviderRegistryImpl;

  static getInstance(): ProviderRegistryImpl {
    if (!ProviderRegistryImpl.instance) {
      ProviderRegistryImpl.instance = new ProviderRegistryImpl();
    }
    return ProviderRegistryImpl.instance;
  }

  register<T>(provider: Provider<T>): void {
    if (this.providers.has(provider.key)) {
      console.warn(`Provider with key "${provider.key}" is already registered. Overwriting.`);
    }
    this.providers.set(provider.key, provider);
  }

  get<T>(key: string): Provider<T> | undefined {
    return this.providers.get(key) as Provider<T> | undefined;
  }

  invalidateAll(): void {
    this.providers.forEach(provider => provider.invalidate());
  }

  cleanup(): void {
    this.providers.forEach(provider => {
      if ('cleanup' in provider && typeof provider.cleanup === 'function') {
        provider.cleanup();
      }
    });
    this.providers.clear();
  }

  // Development helper
  listProviders(): string[] {
    return Array.from(this.providers.keys());
  }

  // Debug helper
  getProviderState(key: string): any {
    const provider = this.providers.get(key);
    return provider ? provider.getState() : null;
  }
}

export const providerRegistry = ProviderRegistryImpl.getInstance();