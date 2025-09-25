import { useState, useEffect } from 'react';
import { Booking, BookingHistory } from '@/src/models/Booking';
import { BookingService } from '@/src/services/bookingService';

export const useBookings = (userId: string, userRole: 'client' | 'provider') => {
  const [bookings, setBookings] = useState<BookingHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (userId) {
      loadBookings();
    }
  }, [userId, userRole]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      let data: BookingHistory[];
      
      if (userRole === 'client') {
        data = await BookingService.getClientBookings(userId);
      } else {
        data = await BookingService.getProviderBookings(userId);
      }
      
      setBookings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async (bookingData: Partial<Booking>) => {
    try {
      const newBooking = await BookingService.createBooking(bookingData);
      await loadBookings(); // Refresh list
      return newBooking;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create booking');
      throw err;
    }
  };

  const updateBookingStatus = async (bookingId: string, status: Booking['status']) => {
    try {
      await BookingService.updateBookingStatus(bookingId, status);
      await loadBookings(); // Refresh list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update booking');
      throw err;
    }
  };

  return {
    bookings,
    loading,
    error,
    createBooking,
    updateBookingStatus,
    refreshBookings: loadBookings,
  };
};
