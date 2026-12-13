import type { BookingResult } from "@/types/event";

export type BookingStatus = "confirmed" | "cancelled";

export interface MyBooking {
  id: string;
  // null if the event was deleted after the booking was made
  event: { id: string; name: string; venue: string; dateTime: string } | null;
  tickets: number;
  totalPrice: number;
  bookedAt: string;
  status: BookingStatus;
  canCancel: boolean; // computed by the server, use it to show/hide the Cancel button
}

export interface MyBookingsResponse {
  data: MyBooking[];
}

// Same shape as a new booking, plus the cancellation time
export interface CancelBookingResult extends BookingResult {
  cancelledAt: string;
}