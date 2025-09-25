import { ProviderBase } from './ProviderBase';
import { ProviderConfig } from './types';

export class FutureProviderImpl<T> extends ProviderBase<T> {
  private fetcher: () => Promise<T>;

  constructor(key: string, fetcher: () => Promise<T>, config?: ProviderConfig) {
    super(key, config);
    this.fetcher = fetcher;
  }

  async fetchData(): Promise<T> {
    return this.fetcher();
  }
}