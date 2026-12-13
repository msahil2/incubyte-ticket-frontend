import { MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Artist, Event } from "@/types";

export function AboutSection({ event }: { event: Event }) {
  const paragraphs = event.description ?? [
    `Join us for ${event.title} at ${event.venue}, ${event.city}. More details about this event will be announced soon.`,
  ];
  return (
    <Card className="p-6 sm:p-8">
      <h2 className="mb-4 font-display text-xl font-bold text-gray-900">About This Event</h2>
      <div className="space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="leading-relaxed text-gray-600">{p}</p>
        ))}
      </div>
    </Card>
  );
}

export function LineupSection({ lineup }: { lineup: Artist[] }) {
  return (
    <Card className="p-6 sm:p-8">
      <h2 className="mb-4 font-display text-xl font-bold text-gray-900">Featured Artists</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {lineup.map((artist) => (
          <div key={artist.name} className="text-center">
            <div
              className={`mx-auto mb-2 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl font-bold text-white ${artist.gradient}`}
            >
              {artist.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)}
            </div>
            <p className="text-sm font-medium text-gray-900">{artist.name}</p>
            <p className="text-xs text-gray-500">{artist.genre}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function VenueSection({ event }: { event: Event }) {
  return (
    <Card className="p-6 sm:p-8">
      <h2 className="mb-4 font-display text-xl font-bold text-gray-900">Venue Location</h2>
      <div className="flex h-48 items-center justify-center rounded-xl bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="text-center">
          <MapPin className="mx-auto mb-2 h-8 w-8 text-gray-400" />
          <p className="text-sm text-gray-500">
            {event.venue}, {event.city}
          </p>
          {event.address && <p className="mt-1 text-xs text-gray-400">{event.address}</p>}
        </div>
      </div>
    </Card>
  );
}
