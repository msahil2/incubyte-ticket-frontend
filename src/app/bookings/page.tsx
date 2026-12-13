import type { Metadata } from "next";
import { BookingsView } from "@/components/bookings/BookingsView";
import { getBookings, getEvents } from "@/lib/data";
import type { BookingWithEvent } from "@/types";

export const metadata: Metadata = { title: "My Bookings" };

export default async function BookingsPage() {
  const [bookings, events] = await Promise.all([getBookings(), getEvents()]);
  const eventsById = new Map(events.map((e) => [e.id, e]));

  const withEvents = bookings.flatMap<BookingWithEvent>((b) => {
    const event = eventsById.get(b.eventId);
    return event ? [{ ...b, event }] : [];
  });

  return <BookingsView initialBookings={withEvents} />;
}
