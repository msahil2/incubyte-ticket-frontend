import type { MyBooking } from "@/types/booking";

// MyBooking plus derived display values used by the bookings UI.
export type BookingView = MyBooking & {
  reference: string;
  unitPrice: number;
};

/** GET /api/v1/bookings/me row -> shape used by BookingsView and BookingCard. */
export function toBookingView(booking: MyBooking): BookingView {
  return {
    ...booking,
    reference: `#${booking.id.slice(-8).toUpperCase()}`,
    unitPrice:
      booking.tickets > 0
        ? booking.totalPrice / booking.tickets
        : booking.ticketPriceAtBooking,
  };
}
