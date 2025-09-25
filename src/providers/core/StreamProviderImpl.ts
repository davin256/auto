import { ProviderBase } from './ProviderBase';
import { StreamProvider as IStreamProvider, ProviderConfig } from './types';

export class StreamProviderImpl<T> extends ProviderBase<T> implements IStreamProvider<T> {
  public readonly stream: ReadableStream<T> | null = null;
  private streamSource: () => AsyncIterable<T> | ReadableStream<T>;
  private subscription: any = null;

  constructor(
    key: string,
    streamSource: () => AsyncIterable<T> | ReadableStream<T>,
    config?: ProviderConfig
  ) {
    super(key, config);
    this.streamSource = streamSource;
    this.startListening();
  }

  async fetchData(): Promise<T> {
    // For stream providers, return the latest value or fetch initial
    if (this.state.data !== undefined) {
      return this.state.data;
    }

    // If no data yet, try to get initial value from stream
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Stream initial value timeout'));
      }, 5000);

      const unsubscribe = this.subscribe((state) => {
        if (state.data !== undefined) {
          clearTimeout(timeout);
          unsubscribe();
          resolve(state.data);
        }
        if (state.error) {
          clearTimeout(timeout);
          unsubscribe();
          reject(state.error);
        }
      });
    });
  }

  private async startListening(): Promise<void> {
    try {
      const source = this.streamSource();

      if (this.isAsyncIterable(source)) {
        // Handle AsyncIterable (like Supabase realtime)
        for await (const value of source) {
          this.setState({
            data: value,
            loading: false,
            error: null,
            lastUpdated: Date.now(),
          });
        }
      } else {
        // Handle ReadableStream
        const reader = source.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          this.setState({
            data: value,
            loading: false,
            error: null,
            lastUpdated: Date.now(),
          });
        }
      }
    } catch (error) {
      this.setState({
        loading: false,
        error: error as Error,
      });
    }
  }

  private isAsyncIterable(obj: any): obj is AsyncIterable<T> {
    return obj && typeof obj[Symbol.asyncIterator] === 'function';
  }

  invalidate(): void {
    super.invalidate();
    // Restart stream on invalidation
    this.startListening();
  }

  // Cleanup method for when provider is no longer needed
  cleanup(): void {
    if (this.subscription) {
      this.subscription.unsubscribe?.();
      this.subscription = null;
    }
  }
}