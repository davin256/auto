// /services/bookingService.ts
import { supabase } from './supabase'; // Using local supabase service
import { Booking, BookingHistory } from '@/src/models/Booking';

export const getBooking = async (bookingId: string) => {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('id', bookingId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

export const updateBooking = async (booking: { id: string; status: string }) => {
  const { error } = await supabase
    .from('bookings')
    .update({ status: booking.status })
    .eq('id', booking.id);

  if (error) {
    throw new Error(error.message);
  }
};

// Lightweight static wrapper to match hook expectations
export class BookingService {
  static async getClientBookings(userId: string): Promise<BookingHistory[]> {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('client_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data as any as BookingHistory[]) || [];
  }

  static async getProviderBookings(userId: string): Promise<BookingHistory[]> {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('provider_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return (data as any as BookingHistory[]) || [];
  }

  static async createBooking(bookingData: Partial<Booking>): Promise<Booking> {
    const { data, error } = await supabase
      .from('bookings')
      .insert({ ...bookingData })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return data as any as Booking;
  }

  static async updateBookingStatus(bookingId: string, status: Booking['status']): Promise<void> {
    const { error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', bookingId);

    if (error) throw new Error(error.message);
  }
}
