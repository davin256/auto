import { createComputedProvider, createStateProvider } from '../core';
import { authStateProvider, userRoleProvider, permissionsProvider } from '../auth/authProviders';
import { unreadCountProvider } from '../notifications/notificationProviders';
import { unreadConversationsCountProvider } from '../messaging/messagingProviders';

// Navigation state provider
export const navigationStateProvider = createStateProvider('navigation.state', {
  currentRoute: '/',
  previousRoute: null as string | null,
  canGoBack: false,
  params: {} as Record<string, any>,
});

// Tab configuration provider - adapts based on user role
export const tabConfigProvider = createComputedProvider(
  'navigation.tabConfig',
  [userRoleProvider, permissionsProvider, unreadCountProvider, unreadConversationsCountProvider],
  (userRole, permissions, notificationCount, messageCount) => {
    const baseTabs = [
      {
        name: 'index',
        title: userRole.isProvider ? 'Dashboard' : 'Home',
        icon: 'home',
        href: '/(tabs)/',
        visible: true,
      },
      {
        name: 'search',
        title: 'Search',
        icon: 'search',
        href: '/(tabs)/search',
        visible: true,
      },
    ];

    // Role-specific tabs
    if (userRole.isProvider) {
      baseTabs.push(
        {
          name: 'listings',
          title: 'My Listings',
          icon: 'grid',
          href: '/(tabs)/listings',
          visible: permissions.canManageListings,
        },
        {
          name: 'earnings',
          title: 'Earnings',
          icon: 'bar-chart',
          href: '/(tabs)/earnings',
          visible: permissions.canViewEarnings,
        }
      );
    }

    // Common tabs
    baseTabs.push(
      {
        name: 'messages',
        title: 'Messages',
        icon: 'message-circle',
        href: '/conversation',
        visible: true,
        badge: messageCount > 0 ? messageCount : undefined,
      },
      {
        name: 'notifications-screen',
        title: 'Notifications',
        icon: 'bell',
        href: '/(tabs)/notifications-screen',
        visible: false, // Hidden tab, accessible via navigation
        badge: notificationCount > 0 ? notificationCount : undefined,
      },
      {
        name: 'profile',
        title: 'Profile',
        icon: 'user',
        href: '/(tabs)/profile',
        visible: true,
      }
    );

    return baseTabs.filter(tab => tab.visible);
  }
);

// Route access provider - determines if user can access specific routes
export const routeAccessProvider = createComputedProvider(
  'navigation.routeAccess',
  [authStateProvider, userRoleProvider, permissionsProvider],
  (authState, userRole, permissions) => {
    const access = {
      // Public routes
      '/welcome': true,
      '/(auth)/login': !authState.isAuthenticated,
      '/(auth)/signup': !authState.isAuthenticated,
      '/(auth)/reset-password': !authState.isAuthenticated,

      // Protected routes
      '/(tabs)/': authState.isAuthenticated,
      '/(tabs)/search': authState.isAuthenticated,
      '/(tabs)/profile': authState.isAuthenticated,
      '/(tabs)/notifications-screen': authState.isAuthenticated,
      '/conversation': authState.isAuthenticated,
      '/account': authState.isAuthenticated,
      '/security': authState.isAuthenticated,
      '/notification-settings': authState.isAuthenticated,

      // Client-specific routes
      '/(client)/': userRole.isClient,
      '/(client)/book-service': userRole.isClient && permissions.canCreateBookings,
      '/(client)/providers': userRole.isClient,
      '/(client)/index': userRole.isClient,

      // Provider-specific routes
      '/(provider)/': userRole.isProvider,
      '/(provider)/index': userRole.isProvider,
      '/(provider)/bookings': userRole.isProvider && permissions.canViewBookings,
      '/(provider)/earnings': userRole.isProvider && permissions.canViewEarnings,
      '/(provider)/profile': userRole.isProvider && permissions.canManageProviderProfile,
      '/(provider)/services': userRole.isProvider && permissions.canManageListings,
      '/provider/analytics': userRole.isProvider && permissions.canViewAnalytics,
      '/provider/create-listing': userRole.isProvider && permissions.canManageListings,
      '/provider/business-profile': userRole.isProvider && permissions.canManageProviderProfile,
      '/provider/documents': userRole.isProvider,
      '/provider/upgrade': userRole.isProvider && permissions.canManageSubscription,

      // Tab-specific routes
      '/(tabs)/listings': userRole.isProvider && permissions.canManageListings,
      '/(tabs)/earnings': userRole.isProvider && permissions.canViewEarnings,

      // Service management
      '/add-service': userRole.isProvider && permissions.canManageListings,
      '/edit-service/[id]': userRole.isProvider && permissions.canManageListings,
      '/listing/[id]': authState.isAuthenticated,

      // Payment routes
      '/payments': authState.isAuthenticated,
      '/payment-success': authState.isAuthenticated,
    };

    return access;
  }
);

// Navigation actions provider
export const navigationActionsProvider = createStateProvider('navigation.actions', {
  navigate: (route: string, params?: Record<string, any>) => {
    const currentState = navigationStateProvider.getValue();
    navigationStateProvider.set({
      currentRoute: route,
      previousRoute: currentState.currentRoute,
      canGoBack: true,
      params: params || {},
    });
  },

  goBack: () => {
    const currentState = navigationStateProvider.getValue();
    if (currentState.previousRoute) {
      navigationStateProvider.set({
        currentRoute: currentState.previousRoute,
        previousRoute: null,
        canGoBack: false,
        params: {},
      });
    }
  },

  replace: (route: string, params?: Record<string, any>) => {
    navigationStateProvider.set({
      currentRoute: route,
      previousRoute: null,
      canGoBack: false,
      params: params || {},
    });
  },

  setParams: (params: Record<string, any>) => {
    const currentState = navigationStateProvider.getValue();
    navigationStateProvider.set({
      ...currentState,
      params: { ...currentState.params, ...params },
    });
  },
});

// Breadcrumb provider for complex navigation
export const breadcrumbProvider = createComputedProvider(
  'navigation.breadcrumb',
  [navigationStateProvider, userRoleProvider],
  (navState, userRole) => {
    const route = navState.currentRoute;
    const breadcrumbs: Array<{ title: string; href?: string }> = [];

    // Parse route and build breadcrumbs
    if (route.startsWith('/(tabs)/')) {
      breadcrumbs.push({ title: userRole.isProvider ? 'Dashboard' : 'Home', href: '/(tabs)/' });

      if (route.includes('/profile')) {
        breadcrumbs.push({ title: 'Profile' });
      } else if (route.includes('/search')) {
        breadcrumbs.push({ title: 'Search' });
      } else if (route.includes('/listings')) {
        breadcrumbs.push({ title: 'My Listings' });
      } else if (route.includes('/earnings')) {
        breadcrumbs.push({ title: 'Earnings' });
      } else if (route.includes('/notifications-screen')) {
        breadcrumbs.push({ title: 'Notifications' });
      }
    } else if (route.startsWith('/provider/')) {
      breadcrumbs.push({ title: 'Provider', href: '/(provider)/' });

      if (route.includes('/analytics')) {
        breadcrumbs.push({ title: 'Analytics' });
      } else if (route.includes('/create-listing')) {
        breadcrumbs.push({ title: 'Create Listing' });
      } else if (route.includes('/business-profile')) {
        breadcrumbs.push({ title: 'Business Profile' });
      }
    } else if (route.startsWith('/(client)/')) {
      breadcrumbs.push({ title: 'Client', href: '/(client)/' });

      if (route.includes('/book-service')) {
        breadcrumbs.push({ title: 'Book Service' });
      } else if (route.includes('/providers')) {
        breadcrumbs.push({ title: 'Providers' });
      }
    }

    return breadcrumbs;
  }
);

// Quick actions provider - role-based quick navigation actions
export const quickActionsProvider = createComputedProvider(
  'navigation.quickActions',
  [userRoleProvider, permissionsProvider],
  (userRole, permissions) => {
    const actions = [];

    if (userRole.isClient) {
      actions.push(
        {
          title: 'Book Service',
          subtitle: 'Find and book a service',
          icon: 'calendar',
          route: '/(client)/book-service',
          color: '#007AFF',
          enabled: permissions.canCreateBookings,
        },
        {
          title: 'Find Providers',
          subtitle: 'Browse service providers',
          icon: 'search',
          route: '/(client)/providers',
          color: '#34C759',
          enabled: true,
        }
      );
    }

    if (userRole.isProvider) {
      actions.push(
        {
          title: 'Create Listing',
          subtitle: 'Add a new service',
          icon: 'plus',
          route: '/provider/create-listing',
          color: '#007AFF',
          enabled: permissions.canManageListings,
        },
        {
          title: 'View Analytics',
          subtitle: 'Check your performance',
          icon: 'bar-chart',
          route: '/provider/analytics',
          color: '#FF9500',
          enabled: permissions.canViewAnalytics,
        },
        {
          title: 'Manage Bookings',
          subtitle: 'Handle customer requests',
          icon: 'calendar',
          route: '/(provider)/bookings',
          color: '#34C759',
          enabled: permissions.canViewBookings,
        }
      );
    }

    // Common actions
    actions.push(
      {
        title: 'Messages',
        subtitle: 'Chat with others',
        icon: 'message-circle',
        route: '/conversation',
        color: '#5856D6',
        enabled: true,
      },
      {
        title: 'Account Settings',
        subtitle: 'Manage your account',
        icon: 'settings',
        route: '/account',
        color: '#8E8E93',
        enabled: true,
      }
    );

    return actions.filter(action => action.enabled);
  }
);