// Core provider system
export * from './core';

// Auth providers
export * from './auth/authProviders';

// Business logic providers
export * from './booking/bookingProviders';
export * from './notifications/notificationProviders';
export * from './messaging/messagingProviders';

// UI providers
export * from './navigation/navigationProviders';

// Initialize all providers
export const initializeProviders = () => {
  // Initialize auth providers
  import('./auth/authProviders').then(({ initializeAuthProviders }) => {
    initializeAuthProviders();
  });

  // Initialize real-time subscriptions
  import('./booking/bookingProviders').then(({ bookingUpdatesProvider }) => {
    // Start listening to booking updates
    bookingUpdatesProvider.get().catch(console.error);
  });

  import('./notifications/notificationProviders').then(({ notificationUpdatesProvider }) => {
    // Start listening to notification updates
    notificationUpdatesProvider.get().catch(console.error);
  });

  import('./messaging/messagingProviders').then(({ conversationUpdatesProvider }) => {
    // Start listening to conversation updates
    conversationUpdatesProvider.get().catch(console.error);
  });

  console.log('🔄 Provider system initialized');
};

// Cleanup function for app shutdown
export const cleanupProviders = () => {
  import('./core').then(({ providerRegistry }) => {
    providerRegistry.cleanup();
  });
  console.log('🧹 Provider system cleaned up');
};