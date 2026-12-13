import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { EventCover } from "./EventCover";
import { CATEGORIES } from "@/lib/constants";
import { getSeatStatus } from "@/lib/events";
import { formatDate, formatTime } from "@/lib/utils";
import type { EventItem } from "@/types/event";

export function EventDetailHero({ event }: { event: EventItem }) {
  const category = CATEGORIES[event.category];
  const seats = getSeatStatus(event);

  return (
    <EventCover event={event} className="h-64 sm:h-80 lg:h-96" hideIcon>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl p-6 sm:p-10">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge className="bg-purple-500/90 text-white">
            {category.emoji} {category.label}
          </Badge>
          <Badge className={seats.heroBadge}>
            {seats.tone === "sold-out" ? "Sold Out" : seats.label}
          </Badge>
        </div>
        <h1 className="mb-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          {event.name}
        </h1>
        <p className="text-lg text-white/80">
          {formatDate(event.dateTime)} · {formatTime(event.dateTime)} · {event.venue}
        </p>
        <p className="mt-1 text-sm text-white/70">
          Event code {event.code} · {event.totalSeats} total tickets
        </p>
      </div>

      <Link
        href="/events"
        aria-label="Back to events"
        className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm transition-all hover:bg-white/30"
      >
        <ArrowLeft className="h-5 w-5" />
      </Link>
    </EventCover>
  );
}
