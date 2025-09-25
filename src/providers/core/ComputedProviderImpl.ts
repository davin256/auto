import { ProviderBase } from './ProviderBase';
import { ComputedProvider as IComputedProvider, Provider, ProviderConfig } from './types';

export class ComputedProviderImpl<T> extends ProviderBase<T> implements IComputedProvider<T> {
  public readonly dependencies: Provider<any>[];
  private computer: (...values: any[]) => T;
  private unsubscribeFunctions: (() => void)[] = [];

  constructor(
    key: string,
    dependencies: Provider<any>[],
    computer: (...values: any[]) => T,
    config?: ProviderConfig
  ) {
    super(key, config);
    this.dependencies = dependencies;
    this.computer = computer;
    this.subscribeToDependencies();
  }

  async fetchData(): Promise<T> {
    // Get all dependency values
    const values = await Promise.all(
      this.dependencies.map(dep => dep.get())
    );

    // Compute new value
    return this.computer(...values);
  }

  private subscribeToDependencies(): void {
    // Subscribe to all dependencies
    this.dependencies.forEach(dep => {
      const unsubscribe = dep.subscribe(() => {
        // When any dependency changes, recompute
        this.recompute();
      });
      this.unsubscribeFunctions.push(unsubscribe);
    });
  }

  private async recompute(): Promise<void> {
    try {
      const newValue = await this.fetchData();
      this.setState({
        data: newValue,
        loading: false,
        error: null,
        lastUpdated: Date.now(),
      });
    } catch (error) {
      this.setState({
        loading: false,
        error: error as Error,
      });
    }
  }

  // Override to handle dependency loading states
  async get(): Promise<T> {
    // Check if any dependencies are loading
    const dependencyStates = this.dependencies.map(dep => dep.getState());
    const anyLoading = dependencyStates.some(state => state.loading);
    const anyError = dependencyStates.find(state => state.error);

    if (anyLoading) {
      this.setState({ loading: true, error: null });
    }

    if (anyError) {
      this.setState({
        loading: false,
        error: new Error(`Dependency error: ${anyError.error?.message}`)
      });
      throw anyError.error;
    }

    // If we have computed data and it's fresh, return it
    if (this.state.data !== undefined && !this.needsRecompute()) {
      return this.state.data;
    }

    // Otherwise compute fresh value
    return this.fetchWithState();
  }

  private needsRecompute(): boolean {
    // Recompute if any dependency has updated since our last update
    return this.dependencies.some(dep => {
      const depState = dep.getState();
      return depState.lastUpdated > this.state.lastUpdated;
    });
  }

  invalidate(): void {
    super.invalidate();
    // Also invalidate dependencies
    this.dependencies.forEach(dep => dep.invalidate());
  }

  // Cleanup method
  cleanup(): void {
    this.unsubscribeFunctions.forEach(unsubscribe => unsubscribe());
    this.unsubscribeFunctions = [];
  }
}