import { createStateProvider, createComputedProvider, createFutureProvider } from '../core';
import { supabase } from '@/src/services/supabase';
import { pushTokenService } from '@/src/services/pushTokenService';
import type { User } from '@/src/types/models';
import type { UserRole } from '@/src/hooks/useAuth';

// Core auth state
export const authStateProvider = createStateProvider('auth.state', {
  user: null as User | null,
  loading: true,
  isAuthenticated: false,
});

// User role provider - computed from auth state
export const userRoleProvider = createComputedProvider(
  'auth.userRole',
  [authStateProvider],
  (authState) => {
    return {
      role: authState.user?.role as UserRole | null,
      isClient: authState.user?.role === 'client',
      isProvider: authState.user?.role === 'provider',
      canUpgradeToProvider: authState.user?.role === 'client',
    };
  }
);

// Auth session provider - manages Supabase session
export const authSessionProvider = createFutureProvider(
  'auth.session',
  async () => {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      throw error;
    }
    return data.session;
  },
  {
    staleTime: 60 * 1000, // 1 minute
    cacheTime: 5 * 60 * 1000, // 5 minutes
  }
);

// User profile provider - fetches full user data
export const userProfileProvider = createFutureProvider(
  'auth.userProfile',
  async () => {
    const session = await authSessionProvider.get();
    if (!session?.user?.id) {
      throw new Error('No authenticated user');
    }

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', session.user.id)
      .single();

    if (error && error.code === 'PGRST116') {
      // No user profile yet
      return null;
    }
    if (error) throw error;

    return data as User;
  },
  {
    staleTime: 30 * 1000, // 30 seconds
    cacheTime: 5 * 60 * 1000, // 5 minutes
  }
);

// Permissions provider - computed based on user role and auth state
export const permissionsProvider = createComputedProvider(
  'auth.permissions',
  [authStateProvider, userRoleProvider],
  (authState, userRole) => {
    if (!authState.isAuthenticated || !authState.user) {
      return {
        canViewBookings: false,
        canCreateBookings: false,
        canManageListings: false,
        canViewEarnings: false,
        canManageProviderProfile: false,
        canUpgradeToProvider: false,
        canViewAnalytics: false,
        canManageSubscription: false,
      };
    }

    const basePermissions = {
      canViewBookings: true,
      canCreateBookings: userRole.isClient,
      canManageListings: userRole.isProvider,
      canViewEarnings: userRole.isProvider,
      canManageProviderProfile: userRole.isProvider,
      canUpgradeToProvider: userRole.isClient,
      canViewAnalytics: userRole.isProvider,
      canManageSubscription: userRole.isProvider,
    };

    return basePermissions;
  }
);

// Auth actions provider - contains all auth-related actions
export const authActionsProvider = createStateProvider('auth.actions', {
  signUp: async (email: string, password: string, fullName: string, phoneNumber: string) => {
    // Implementation will be moved from useAuth hook
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone_number: phoneNumber,
          role: 'client',
        },
      },
    });

    if (error) throw error;

    if (data.user) {
      const { error: userError } = await supabase.from('users').insert([
        {
          id: data.user.id,
          email: data.user.email,
          full_name: fullName,
          phone_number: phoneNumber,
          role: 'client',
        },
      ]);
      if (userError) throw userError;
    }

    return { success: true };
  },

  signIn: async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;
    return { success: true };
  },

  signOut: async () => {
    const authState = authStateProvider.getValue();
    if (authState.user?.id) {
      try {
        await pushTokenService.cleanupTokensForUser(authState.user.id);
      } catch (tokenError) {
        console.error('Error cleaning up push tokens during signout:', tokenError);
      }
    }

    const { error } = await supabase.auth.signOut();
    if (error) throw error;

    // Clear auth state
    authStateProvider.set({
      user: null,
      loading: false,
      isAuthenticated: false,
    });

    return { success: true };
  },

  verifyOtp: async (email: string, token: string) => {
    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'signup',
    });

    if (error) throw error;
    return { success: true };
  },

  resetPassword: async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
    return { success: true };
  },

  upgradeToProvider: async (providerData: {
    businessName: string;
    businessType: string;
    description: string;
    phoneNumber: string;
    address: string;
    city: string;
    selectedPlan: string;
  }) => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    // Update user role
    const { error: userError } = await supabase
      .from('users')
      .update({ role: 'provider' })
      .eq('id', authState.user.id);

    if (userError) throw userError;

    // Create provider profile
    const { error: profileError } = await supabase
      .from('provider_profiles')
      .upsert({
        user_id: authState.user.id,
        business_name: providerData.businessName,
        business_type: providerData.businessType,
        description: providerData.description,
        phone_number: providerData.phoneNumber,
        address: providerData.address,
        city: providerData.city,
        verification_status: 'pending',
      }, { onConflict: 'user_id' });

    if (profileError) throw profileError;

    // Create subscription
    const nextPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const { error: subscriptionError } = await supabase
      .from('subscriptions')
      .insert({
        provider_id: authState.user.id,
        tier: providerData.selectedPlan,
        status: 'active',
        current_period_start: new Date(),
        current_period_end: nextPeriodEnd,
      });

    if (subscriptionError) throw subscriptionError;

    // Refresh user data
    userProfileProvider.invalidate();
    authStateProvider.invalidate();

    return { success: true };
  },
});

// Initialize auth state listener
export const initializeAuthProviders = () => {
  // Listen to Supabase auth changes
  supabase.auth.onAuthStateChange(async (event, session) => {
    try {
      if (session?.user) {
        // Fetch user profile
        const profile = await userProfileProvider.get();

        if (profile) {
          authStateProvider.set({
            user: profile,
            loading: false,
            isAuthenticated: true,
          });

          // Attach push token
          try {
            await pushTokenService.attachTokenToUser(profile.id);
          } catch (tokenError) {
            console.error('Error managing push token during auth state change:', tokenError);
          }
        } else {
          authStateProvider.set({
            user: null,
            loading: false,
            isAuthenticated: false,
          });
        }
      } else {
        authStateProvider.set({
          user: null,
          loading: false,
          isAuthenticated: false,
        });
      }
    } catch (error) {
      console.error('Error handling auth state change:', error);
      authStateProvider.set({
        user: null,
        loading: false,
        isAuthenticated: false,
      });
    }
  });

  // Initial session check
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error('Error getting initial session:', error);
      authStateProvider.set({
        user: null,
        loading: false,
        isAuthenticated: false,
      });
    }
  });
};