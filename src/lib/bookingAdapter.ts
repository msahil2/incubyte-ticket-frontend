import type { BookingWithEvent } from "@/types";
import type { MyBooking } from "@/types/booking";
import { cityFromVenue, coverFor } from "./eventAdapter";

// BookingWithEvent plus the server-computed canCancel flag
export type BookingView = BookingWithEvent & { canCancel: boolean };

/** GET /api/bookings/me row -> the shape BookingsView, BookingCard and BookingStats already use. */
export function toBookingView(b: MyBooking): BookingView {
  const unitPrice = b.tickets > 0 ? b.totalPrice / b.tickets : 0; // snapshot price = total / tickets
  const ev = b.event;
  const eventId = ev?.id ?? "";

  return {
    id: b.id,
    reference: `#${b.id.slice(-8).toUpperCase()}`,
    eventId,
    status: b.status,
    quantity: b.tickets,
    unitPrice,
    bookedAt: b.bookedAt,
    canCancel: b.canCancel,
    event: {
      id: eventId,
      code: "",
      title: ev?.name ?? "Event removed",
      category: "concert", // /me doesn't return category; only used for cover styling
      cover: coverFor(eventId || b.id),
      startsAt: ev?.dateTime ?? b.bookedAt,
      venue: ev?.venue ?? "-",
      city: ev ? cityFromVenue(ev.venue) : "",
      price: unitPrice,
      totalSeats: 0,
      seatsLeft: 0,
      popularity: 0,
    },
  };
}