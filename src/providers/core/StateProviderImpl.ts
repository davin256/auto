import { ProviderBase } from './ProviderBase';
import { StateProvider as IStateProvider, ProviderConfig } from './types';

export class StateProviderImpl<T> extends ProviderBase<T> implements IStateProvider<T> {
  private initialValue: T;

  constructor(key: string, initialValue: T, config?: ProviderConfig) {
    super(key, config);
    this.initialValue = initialValue;
    this.state.data = initialValue;
    this.state.lastUpdated = Date.now();
  }

  async fetchData(): Promise<T> {
    // State providers don't fetch, they just return current state
    return this.state.data || this.initialValue;
  }

  set(value: T | ((prev: T) => T)): void {
    const newValue = typeof value === 'function'
      ? (value as (prev: T) => T)(this.state.data || this.initialValue)
      : value;

    this.setState({
      data: newValue,
      lastUpdated: Date.now(),
      error: null,
    });
  }

  // Override get to be synchronous for state providers
  async get(): Promise<T> {
    return this.state.data || this.initialValue;
  }

  // Synchronous version for state providers
  getValue(): T {
    return this.state.data || this.initialValue;
  }
}