export type ProviderState<T> = {
  data: T;
  loading: boolean;
  error: Error | null;
  lastUpdated: number;
};

export type ProviderConfig = {
  cacheTime?: number; // ms to keep in cache
  staleTime?: number; // ms before considered stale
  refetchOnWindowFocus?: boolean;
  refetchOnReconnect?: boolean;
};

export type ProviderListener<T> = (state: ProviderState<T>) => void;

export type ProviderDependency<T = any> = Provider<T>;

export interface Provider<T> {
  readonly key: string;
  readonly config: ProviderConfig;
  get(): Promise<T>;
  getState(): ProviderState<T>;
  subscribe(listener: ProviderListener<T>): () => void;
  invalidate(): void;
  refresh(): Promise<void>;
}

export interface StateProvider<T> extends Provider<T> {
  set(value: T | ((prev: T) => T)): void;
}

export interface StreamProvider<T> extends Provider<T> {
  readonly stream: ReadableStream<T> | null;
}

export interface ComputedProvider<T> extends Provider<T> {
  readonly dependencies: Provider<any>[];
}

export type ProviderRegistry = {
  register<T>(provider: Provider<T>): void;
  get<T>(key: string): Provider<T> | undefined;
  invalidateAll(): void;
  cleanup(): void;
};