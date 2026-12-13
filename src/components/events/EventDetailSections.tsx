import { MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cityFromVenue } from "@/lib/events";
import { formatDate, formatLongDate, formatTime } from "@/lib/utils";
import type { EventItem } from "@/types/event";

export function AboutSection({ event }: { event: EventItem }) {
  return (
    <Card className="p-6 sm:p-8">
      <h2 className="mb-4 font-display text-xl font-bold text-gray-900">About This Event</h2>
      <div className="space-y-4">
        <p className="leading-relaxed text-gray-600">
          Join us for {event.name} at {event.venue}. The event starts on{" "}
          {formatLongDate(event.dateTime)} at {formatTime(event.dateTime)}.
        </p>
        <p className="leading-relaxed text-gray-600">
          {event.seatsAvailable} of {event.totalSeats} tickets are still available.
          Tickets are priced at {event.ticketPrice === 0 ? "free" : `$${event.ticketPrice}`} each.
        </p>
      </div>
    </Card>
  );
}

export function VenueSection({ event }: { event: EventItem }) {
  const city = cityFromVenue(event.venue);

  return (
    <Card className="p-6 sm:p-8">
      <h2 className="mb-4 font-display text-xl font-bold text-gray-900">Venue & Schedule</h2>
      <div className="flex h-48 items-center justify-center rounded-xl bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="text-center">
          <MapPin className="mx-auto mb-2 h-8 w-8 text-gray-400" />
          <p className="text-sm text-gray-500">
            {event.venue}
            {city ? `, ${city}` : ""}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            {formatDate(event.dateTime)} · {formatTime(event.dateTime)}
          </p>
        </div>
      </div>
    </Card>
  );
}
