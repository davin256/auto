import { supabase } from './supabase';
import {
  ApiResponse,
  Booking,
  BookingMetrics,
  BulkUpdateResult,
  DateRange,
  Invoice,
  TimeSlot,
} from '../types/models';
import { CreateBookingRequest } from '../types/models';
import { notificationService } from '@/src/services/notificationService';

class EnhancedBookingService {
  async createBooking(request: CreateBookingRequest): Promise<ApiResponse<Booking>> {
    try {
      const user = await supabase.auth.getUser();
      const { data, error } = await supabase
        .from('bookings')
        .insert({
          client_id: user.data.user?.id,
          provider_id: request.providerId,
          service_item_id: request.serviceItemId,
          vehicle_id: request.vehicleId,
          booking_date: request.bookingDate,
          status: 'pending'
        })
        .select(`
          *,
          client:users!client_id(*),
          provider:users!provider_id(*),
          service_item:service_items(*),
          vehicle:client_vehicles(*)
        `)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getBookingWithDetails(bookingId: string): Promise<ApiResponse<Booking>> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          client:users!client_id(*),
          provider:users!provider_id(*),
          service_item:service_items(*),
          vehicle:client_vehicles(*)
        `)
        .eq('id', bookingId)
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getUserBookings(userId: string, role: 'client' | 'provider'): Promise<ApiResponse<Booking[]>> {
    try {
      const column = role === 'client' ? 'client_id' : 'provider_id';

      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          client:users!client_id(*),
          provider:users!provider_id(*),
          service_item:service_items(*),
          vehicle:client_vehicles(*)
        `)
        .eq(column, userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async updateBookingStatus(bookingId: string, status: Booking['status']): Promise<ApiResponse<Booking>> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .update({
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', bookingId)
        .select()
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async cancelBooking(bookingId: string): Promise<ApiResponse<Booking>> {
    return this.updateBookingStatus(bookingId, 'cancelled');
  }

  async confirmBooking(bookingId: string): Promise<ApiResponse<Booking>> {
    return this.updateBookingStatus(bookingId, 'confirmed');
  }

  async completeBooking(bookingId: string): Promise<ApiResponse<Booking>> {
    return this.updateBookingStatus(bookingId, 'completed');
  }

  async getBookingsByStatus(userId: string, role: 'client' | 'provider', status: Booking['status']): Promise<ApiResponse<Booking[]>> {
    try {
      const column = role === 'client' ? 'client_id' : 'provider_id';

      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          client:users!client_id(*),
          provider:users!provider_id(*),
          service_item:service_items(*),
          vehicle:client_vehicles(*)
        `)
        .eq(column, userId)
        .eq('status', status)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { success: true, data: data || [] };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  // Phase 3: Advanced features
  async getBookingHistory(userId: string, role: 'client' | 'provider'): Promise<ApiResponse<Booking[]>> {
    return this.getUserBookings(userId, role);
  }

  async rescheduleBooking(bookingId: string, newDate: string): Promise<ApiResponse<Booking>> {
    try {
      const { data: existing, error: readErr } = await supabase
        .from('bookings')
        .select('*')
        .eq('id', bookingId)
        .single();
      if (readErr) throw readErr;

      const { data, error } = await supabase
        .from('bookings')
        .update({
          booking_date: newDate,
          // keep status if cancelled; otherwise set back to pending to re-confirm
          status: existing?.status === 'cancelled' ? 'cancelled' : 'pending',
          updated_at: new Date().toISOString(),
        })
        .eq('id', bookingId)
        .select()
        .single();
      if (error) throw error;

      return { success: true, data };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getAvailableTimeSlots(providerId: string, date: string, serviceItemId?: string): Promise<ApiResponse<TimeSlot[]>> {
    try {
      // Determine working hours from provider profile (providerId here is provider user_id)
      const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
      const { data: profile } = await supabase
        .from('provider_profiles')
        .select('business_hours')
        .eq('user_id', providerId)
        .single();

      // Default window 09:00-17:00 if not configured
      const hours = (profile as any)?.business_hours?.[dayName] || { open: '09:00', close: '17:00', closed: false };
      if (hours.closed) return { success: true, data: [] };

      const dayStart = new Date(date);
      const [openH, openM] = String(hours.open || '09:00').split(':').map((x: string) => parseInt(x, 10));
      const [closeH, closeM] = String(hours.close || '17:00').split(':').map((x: string) => parseInt(x, 10));
      dayStart.setHours(openH, openM, 0, 0);
      const dayEnd = new Date(date);
      dayEnd.setHours(closeH, closeM, 0, 0);

      // Determine per-booking duration (default 60m, optionally from service_items)
      let durationMinutes = 60;
      if (serviceItemId) {
        try {
          const { data: si } = await supabase
            .from('service_items')
            .select('duration')
            .eq('id', serviceItemId)
            .maybeSingle();
          if ((si as any)?.duration && Number((si as any).duration) > 0) {
            durationMinutes = Number((si as any).duration);
          }
        } catch {}
      }

      // Generate start times in 30-minute steps; end = start + duration
      const slots: TimeSlot[] = [];
      const cursor = new Date(dayStart);
      while (cursor < dayEnd) {
        const end = new Date(cursor.getTime() + durationMinutes * 60 * 1000);
        if (end > dayEnd) break;
        slots.push({ start: cursor.toISOString(), end: end.toISOString(), available: true });
        cursor.setMinutes(cursor.getMinutes() + 30);
      }

      // Fetch existing bookings that day
      const dayStartISO = dayStart.toISOString();
      const dayEndISO = dayEnd.toISOString();
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('id, service_item_id, booking_date')
        .eq('provider_id', providerId)
        .gte('booking_date', dayStartISO)
        .lte('booking_date', dayEndISO);
      if (error) throw error;

      // Fetch time off for this provider
      const { data: timeOff } = await supabase
        .from('provider_time_off')
        .select('start_at, end_at')
        .eq('provider_user_id', providerId)
        .lte('start_at', dayEndISO)
        .gte('end_at', dayStartISO);

      const occupiedWindows = (bookings || []).map((b: any) => {
        const start = new Date(b.booking_date);
        const end = new Date(start.getTime() + durationMinutes * 60 * 1000);
        return { start, end };
      });
      for (const r of timeOff || []) {
        occupiedWindows.push({ start: new Date((r as any).start_at), end: new Date((r as any).end_at) });
      }

      // Mark slots that overlap with occupied windows as unavailable
      for (const slot of slots) {
        const s = new Date(slot.start);
        const e = new Date(slot.end);
        const overlaps = occupiedWindows.some(w => s < w.end && e > w.start);
        if (overlaps) slot.available = false;
      }

      return { success: true, data: slots };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async sendBookingReminders(bookingId: string): Promise<ApiResponse<void>> {
    try {
      // Load booking with participants
      const { data: booking, error } = await supabase
        .from('bookings')
        .select('id, client_id, provider_id, booking_date, service_item_id')
        .eq('id', bookingId)
        .single();
      if (error) throw error;

      const date = new Date(booking.booking_date);
      const timeUntil = Math.max(0, Math.round((date.getTime() - Date.now()) / (60 * 1000))); // minutes

      // Notify client
      await notificationService.sendMarketplaceNotification('booking_reminder' as any, booking.client_id, {
        bookingId,
        date: booking.booking_date,
        timeUntil: timeUntil < 60 ? `${timeUntil} min` : `${Math.round(timeUntil / 60)} hr`,
      });

      // Notify provider (reuse booking_reminder template)
      await notificationService.sendMarketplaceNotification('booking_reminder' as any, booking.provider_id, {
        bookingId,
        date: booking.booking_date,
        timeUntil: timeUntil < 60 ? `${timeUntil} min` : `${Math.round(timeUntil / 60)} hr`,
      });

      return { success: true, data: undefined };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async calculateBookingDuration(serviceItemId: string): Promise<ApiResponse<number>> {
    try {
      // Try to read duration from service_items if present; default 60 minutes
      const { data } = await supabase
        .from('service_items')
        .select('duration')
        .eq('id', serviceItemId)
        .maybeSingle();
      const duration = (data as any)?.duration ?? 60;
      return { success: true, data: duration };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getBookingConflicts(providerId: string, dateRange: DateRange): Promise<ApiResponse<{ bookingId: string; overlapMinutes: number; booking: Booking }[]>> {
    try {
      const { data: rows, error } = await supabase
        .from('bookings')
        .select('id, service_item_id, booking_date')
        .eq('provider_id', providerId)
        .gte('booking_date', dateRange.start)
        .lte('booking_date', dateRange.end)
        .order('booking_date', { ascending: true });
      if (error) throw error;

      const defaultDuration = 60; // minutes
      const intervals = (rows || []).map((b: any) => {
        const start = new Date(b.booking_date);
        const end = new Date(start.getTime() + defaultDuration * 60 * 1000);
        return { id: b.id, start, end, booking: b };
      });

      const conflicts: { bookingId: string; overlapMinutes: number; booking: any }[] = [];
      for (let i = 0; i < intervals.length; i++) {
        for (let j = i + 1; j < intervals.length; j++) {
          const a = intervals[i];
          const b = intervals[j];
          if (a.start < b.end && a.end > b.start) {
            const overlapMs = Math.min(a.end.getTime(), b.end.getTime()) - Math.max(a.start.getTime(), b.start.getTime());
            const overlapMinutes = Math.round(overlapMs / (60 * 1000));
            if (overlapMinutes > 0) {
              conflicts.push({ bookingId: `${a.id}-${b.id}`, overlapMinutes, booking: b.booking });
            }
          }
        }
      }

      return { success: true, data: conflicts as any };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async bulkUpdateBookingStatus(bookingIds: string[], status: Booking['status']): Promise<ApiResponse<BulkUpdateResult>> {
    try {
      if (!bookingIds?.length) {
        return { success: true, data: { total: 0, updated: 0, failed: 0, errors: [] } };
      }

      const { data, error } = await supabase
        .from('bookings')
        .update({ status, updated_at: new Date().toISOString() })
        .in('id', bookingIds)
        .select('id');
      if (error) throw error;

      const updatedIds = (data || []).map((r: any) => r.id);
      const updated = updatedIds.length;
      const failed = bookingIds.length - updated;
      const errors = failed > 0 ? bookingIds.filter(id => !updatedIds.includes(id)).map(id => ({ id, error: 'Not found or not updated' })) : [];

      return { success: true, data: { total: bookingIds.length, updated, failed, errors } };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async getBookingMetrics(providerId: string): Promise<ApiResponse<BookingMetrics>> {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('status, created_at, booking_date')
        .eq('provider_id', providerId);
      if (error) throw error;

      const rows = data || [];
      const total = rows.length;
      const confirmed = rows.filter((r: any) => r.status === 'confirmed').length;
      const completed = rows.filter((r: any) => r.status === 'completed').length;
      const cancelled = rows.filter((r: any) => r.status === 'cancelled').length;
      const completionRate = total ? Math.round((completed / total) * 1000) / 10 : 0;
      const cancellationRate = total ? Math.round((cancelled / total) * 1000) / 10 : 0;

      // average lead time (hours)
      const leadTimes = rows
        .map((r: any) => {
          const created = r.created_at ? new Date(r.created_at).getTime() : NaN;
          const start = r.booking_date ? new Date(r.booking_date).getTime() : NaN;
          if (!isFinite(created) || !isFinite(start) || start < created) return null;
          return (start - created) / (60 * 60 * 1000);
        })
        .filter((v: number | null): v is number => typeof v === 'number');
      const avgLeadTimeHours = leadTimes.length ? Math.round((leadTimes.reduce((a, b) => a + b, 0) / leadTimes.length) * 10) / 10 : 0;

      return {
        success: true,
        data: { total, confirmed, completed, cancelled, completionRate, cancellationRate, avgLeadTimeHours },
      };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async generateBookingInvoice(bookingId: string): Promise<ApiResponse<Invoice>> {
    try {
      const { data: booking, error } = await supabase
        .from('bookings')
        .select('id, client_id, provider_id, service_item_id, booking_date')
        .eq('id', bookingId)
        .single();
      if (error) throw error;

      // Look up provider service price if available
      const { data: providerService } = await supabase
        .from('provider_services')
        .select('price')
        .eq('provider_id', booking.provider_id)
        .eq('service_item_id', booking.service_item_id)
        .maybeSingle();

      const price = (providerService as any)?.price ?? 0;
      const items = [{ description: 'Service charge', amount: price }];
      const subtotal = items.reduce((s, it) => s + it.amount, 0);
      const tax = Math.round(subtotal * 0.1 * 100) / 100; // 10% tax
      const total = subtotal + tax;

      const invoice: Invoice = {
        id: `inv_${bookingId}`,
        booking_id: booking.id,
        provider_id: booking.provider_id,
        client_id: booking.client_id,
        items,
        subtotal,
        tax,
        total,
        currency: 'USD',
        issued_at: new Date().toISOString(),
      };

      return { success: true, data: invoice };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  async handleNoShow(bookingId: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: 'cancelled', updated_at: new Date().toISOString() })
        .eq('id', bookingId);
      if (error) throw error;
      return { success: true, data: undefined };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }
}

export const enhancedBookingService = new EnhancedBookingService();
