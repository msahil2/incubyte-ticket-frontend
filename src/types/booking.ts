import type { BookingResult, EventItem } from "@/types/event";

export type BookingStatus = "confirmed" | "cancelled";

export interface MyBooking {
  id: string;
  /** Populated event, or null when the event was deleted after booking. */
  event: EventItem | null;
  tickets: number;
  ticketPriceAtBooking: number;
  totalPrice: number;
  bookedAt: string;
  status: BookingStatus;
  cancelledAt?: string;
  /** Booking is confirmed and the event has not started yet. */
  canCancel: boolean;
}

export interface MyBookingsResponse {
  success: boolean;
  data: MyBooking[];
}

// The cancel endpoint returns the same booking shape as a new booking.
export interface CancelBookingResult {
  success: boolean;
  message: string;
  data: BookingResult;
}
