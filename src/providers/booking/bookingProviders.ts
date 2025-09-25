import { createFutureProvider, createComputedProvider, createStreamProvider, createStateProvider } from '../core';
import { authStateProvider, userRoleProvider } from '../auth/authProviders';
import { supabase } from '@/src/services/supabase';
import { bookingService } from '@/src/services/bookingService';
import { enhancedBookingService } from '@/src/services/enhancedBookingService';
import type { Booking } from '@/src/types/models';

// Core booking data provider - all bookings with caching
export const allBookingsProvider = createFutureProvider(
  'booking.all',
  async () => {
    const result = await bookingService.getBookings();
    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to fetch bookings');
    }
    return result.data || [];
  },
  {
    staleTime: 30 * 1000, // 30 seconds
    cacheTime: 5 * 60 * 1000, // 5 minutes
  }
);

// Real-time booking updates provider
export const bookingUpdatesProvider = createStreamProvider(
  'booking.updates',
  () => {
    const channel = supabase
      .channel('booking_updates')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'bookings' },
        (payload) => {
          // Invalidate bookings when changes occur
          allBookingsProvider.invalidate();
          return payload;
        }
      )
      .subscribe();

    return {
      async *[Symbol.asyncIterator]() {
        // This is a simplified implementation
        // In practice, you'd implement proper stream handling
        yield channel;
      }
    };
  }
);

// CLIENT-SPECIFIC PROVIDERS

// Client's own bookings
export const clientBookingsProvider = createComputedProvider(
  'booking.client',
  [allBookingsProvider, authStateProvider, userRoleProvider],
  (allBookings, authState, userRole) => {
    if (!userRole.isClient || !authState.user?.id) {
      return [];
    }

    return allBookings.filter((booking: Booking) =>
      booking.client_id === authState.user!.id
    );
  }
);

// Client's active bookings (pending, confirmed, in_progress)
export const clientActiveBookingsProvider = createComputedProvider(
  'booking.client.active',
  [clientBookingsProvider],
  (clientBookings) => {
    return clientBookings.filter((booking: Booking) =>
      ['pending', 'confirmed', 'in_progress'].includes(booking.status)
    );
  }
);

// Client's booking history (completed, cancelled)
export const clientBookingHistoryProvider = createComputedProvider(
  'booking.client.history',
  [clientBookingsProvider],
  (clientBookings) => {
    return clientBookings.filter((booking: Booking) =>
      ['completed', 'cancelled'].includes(booking.status)
    );
  }
);

// Available providers for client to book
export const availableProvidersProvider = createFutureProvider(
  'booking.availableProviders',
  async () => {
    const { data, error } = await supabase
      .from('provider_profiles')
      .select(`
        *,
        users!provider_profiles_user_id_fkey(*)
      `)
      .eq('verification_status', 'verified');

    if (error) throw error;
    return data || [];
  },
  {
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 15 * 60 * 1000, // 15 minutes
  }
);

// PROVIDER-SPECIFIC PROVIDERS

// Provider's received bookings
export const providerBookingsProvider = createComputedProvider(
  'booking.provider',
  [allBookingsProvider, authStateProvider, userRoleProvider],
  (allBookings, authState, userRole) => {
    if (!userRole.isProvider || !authState.user?.id) {
      return [];
    }

    return allBookings.filter((booking: Booking) =>
      booking.provider_id === authState.user!.id
    );
  }
);

// Incoming booking requests (pending status)
export const incomingBookingsProvider = createComputedProvider(
  'booking.provider.incoming',
  [providerBookingsProvider],
  (providerBookings) => {
    return providerBookings.filter((booking: Booking) =>
      booking.status === 'pending'
    );
  }
);

// Scheduled bookings (confirmed status)
export const scheduledBookingsProvider = createComputedProvider(
  'booking.provider.scheduled',
  [providerBookingsProvider],
  (providerBookings) => {
    return providerBookings.filter((booking: Booking) =>
      booking.status === 'confirmed'
    );
  }
);

// In-progress bookings
export const activeBookingsProvider = createComputedProvider(
  'booking.provider.active',
  [providerBookingsProvider],
  (providerBookings) => {
    return providerBookings.filter((booking: Booking) =>
      booking.status === 'in_progress'
    );
  }
);

// Completed bookings for provider
export const completedBookingsProvider = createComputedProvider(
  'booking.provider.completed',
  [providerBookingsProvider],
  (providerBookings) => {
    return providerBookings.filter((booking: Booking) =>
      booking.status === 'completed'
    );
  }
);

// Provider revenue from bookings
export const revenueProvider = createComputedProvider(
  'booking.provider.revenue',
  [completedBookingsProvider],
  (completedBookings) => {
    const totalRevenue = completedBookings.reduce((total: number, booking: Booking) => {
      return total + (booking.total_amount || 0);
    }, 0);

    const monthlyRevenue = completedBookings
      .filter((booking: Booking) => {
        const bookingDate = new Date(booking.created_at);
        const now = new Date();
        return bookingDate.getMonth() === now.getMonth() &&
               bookingDate.getFullYear() === now.getFullYear();
      })
      .reduce((total: number, booking: Booking) => {
        return total + (booking.total_amount || 0);
      }, 0);

    return {
      total: totalRevenue,
      monthly: monthlyRevenue,
      bookingCount: completedBookings.length,
    };
  }
);

// BOOKING ACTIONS PROVIDER

export const bookingActionsProvider = createStateProvider('booking.actions', {
  // CLIENT ACTIONS
  createBooking: async (bookingData: {
    provider_id: string;
    service_type: string;
    scheduled_date: string;
    description?: string;
    location?: string;
  }) => {
    const authState = authStateProvider.getValue();
    if (!authState.user?.id) {
      throw new Error('User not authenticated');
    }

    const result = await enhancedBookingService.createBooking({
      client_id: authState.user.id,
      ...bookingData,
    });

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to create booking');
    }

    // Invalidate relevant providers
    allBookingsProvider.invalidate();
    return result.data;
  },

  // SHARED ACTIONS (Client & Provider)
  cancelBooking: async (bookingId: string, reason?: string) => {
    const result = await enhancedBookingService.cancelBooking(bookingId, reason);

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to cancel booking');
    }

    allBookingsProvider.invalidate();
    return result.data;
  },

  rescheduleBooking: async (bookingId: string, newDate: string) => {
    const result = await enhancedBookingService.rescheduleBooking(bookingId, newDate);

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to reschedule booking');
    }

    allBookingsProvider.invalidate();
    return result.data;
  },

  // PROVIDER ACTIONS
  acceptBooking: async (bookingId: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        status: 'confirmed',
        confirmed_at: new Date().toISOString(),
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) throw error;

    allBookingsProvider.invalidate();
    return data;
  },

  rejectBooking: async (bookingId: string, reason?: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        status: 'cancelled',
        cancelled_at: new Date().toISOString(),
        cancellation_reason: reason,
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) throw error;

    allBookingsProvider.invalidate();
    return data;
  },

  startService: async (bookingId: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        status: 'in_progress',
        started_at: new Date().toISOString(),
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) throw error;

    allBookingsProvider.invalidate();
    return data;
  },

  completeService: async (bookingId: string, notes?: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .update({
        status: 'completed',
        completed_at: new Date().toISOString(),
        service_notes: notes,
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) throw error;

    allBookingsProvider.invalidate();
    return data;
  },

  // PAYMENT ACTIONS
  processPayment: async (bookingId: string, paymentData: any) => {
    const result = await enhancedBookingService.processPayment(bookingId, paymentData);

    if (!result.success) {
      throw new Error(result.error?.message || 'Failed to process payment');
    }

    allBookingsProvider.invalidate();
    return result.data;
  },
});

// ROLE-ADAPTIVE DASHBOARD PROVIDER

export const bookingDashboardProvider = createComputedProvider(
  'booking.dashboard',
  [
    authStateProvider,
    userRoleProvider,
    clientActiveBookingsProvider,
    clientBookingHistoryProvider,
    incomingBookingsProvider,
    scheduledBookingsProvider,
    activeBookingsProvider,
    completedBookingsProvider,
    revenueProvider
  ],
  (authState, userRole, clientActive, clientHistory, incoming, scheduled, active, completed, revenue) => {
    if (!authState.isAuthenticated) {
      return {
        type: 'unauthenticated',
        data: null,
      };
    }

    if (userRole.isClient) {
      return {
        type: 'client',
        data: {
          activeBookings: clientActive,
          bookingHistory: clientHistory,
          totalBookings: clientActive.length + clientHistory.length,
          pendingBookings: clientActive.filter((b: Booking) => b.status === 'pending').length,
        },
      };
    }

    if (userRole.isProvider) {
      return {
        type: 'provider',
        data: {
          incomingRequests: incoming,
          scheduledBookings: scheduled,
          activeServices: active,
          completedServices: completed,
          revenue,
          totalRequests: incoming.length,
          todaysBookings: scheduled.filter((b: Booking) => {
            const today = new Date().toDateString();
            const bookingDate = new Date(b.scheduled_date).toDateString();
            return today === bookingDate;
          }).length,
        },
      };
    }

    return {
      type: 'unknown',
      data: null,
    };
  }
);