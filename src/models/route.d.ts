import { ExpoRoute } from 'expo-router/build/Route';

declare global {
  namespace ReactNavigation {
    interface RootParamList {
      '/booking/[id]': { id: string };
    }
  }
}

// Ensure this is treated as a module
export {};