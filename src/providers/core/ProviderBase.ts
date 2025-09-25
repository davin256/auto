import { Provider, ProviderConfig, ProviderState, ProviderListener } from './types';

export abstract class ProviderBase<T> implements Provider<T> {
  public readonly key: string;
  public readonly config: ProviderConfig;

  protected state: ProviderState<T>;
  protected listeners: Set<ProviderListener<T>> = new Set();
  protected cache: Map<string, any> = new Map();
  protected pendingRequests: Map<string, Promise<any>> = new Map();

  constructor(key: string, config: ProviderConfig = {}) {
    this.key = key;
    this.config = {
      cacheTime: 5 * 60 * 1000, // 5 minutes default
      staleTime: 30 * 1000, // 30 seconds default
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      ...config,
    };

    this.state = {
      data: undefined as any,
      loading: false,
      error: null,
      lastUpdated: 0,
    };
  }

  abstract fetchData(): Promise<T>;

  async get(): Promise<T> {
    // Check if we have fresh data
    if (this.state.data && !this.isStale()) {
      return this.state.data;
    }

    // Deduplicate requests
    const cacheKey = `${this.key}_fetch`;
    if (this.pendingRequests.has(cacheKey)) {
      return this.pendingRequests.get(cacheKey)!;
    }

    const fetchPromise = this.fetchWithState();
    this.pendingRequests.set(cacheKey, fetchPromise);

    try {
      const result = await fetchPromise;
      this.pendingRequests.delete(cacheKey);
      return result;
    } catch (error) {
      this.pendingRequests.delete(cacheKey);
      throw error;
    }
  }

  getState(): ProviderState<T> {
    return { ...this.state };
  }

  subscribe(listener: ProviderListener<T>): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  invalidate(): void {
    this.state.lastUpdated = 0;
    this.cache.clear();
    this.notifyListeners();
  }

  async refresh(): Promise<void> {
    await this.fetchWithState();
  }

  protected async fetchWithState(): Promise<T> {
    this.setState({ loading: true, error: null });

    try {
      const data = await this.fetchData();
      this.setState({
        data,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      });
      return data;
    } catch (error) {
      this.setState({
        loading: false,
        error: error as Error,
      });
      throw error;
    }
  }

  protected setState(partial: Partial<ProviderState<T>>): void {
    this.state = { ...this.state, ...partial };
    this.notifyListeners();
  }

  protected notifyListeners(): void {
    this.listeners.forEach(listener => {
      try {
        listener(this.getState());
      } catch (error) {
        console.error(`Error in provider listener for ${this.key}:`, error);
      }
    });
  }

  protected isStale(): boolean {
    if (!this.state.lastUpdated) return true;
    return Date.now() - this.state.lastUpdated > this.config.staleTime!;
  }

  protected isCacheExpired(): boolean {
    if (!this.state.lastUpdated) return true;
    return Date.now() - this.state.lastUpdated > this.config.cacheTime!;
  }
}