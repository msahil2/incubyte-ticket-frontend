"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar, Heart, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EventCover } from "./EventCover";
import { useBookingModal } from "@/context/BookingModalProvider";
import { CATEGORIES } from "@/lib/constants";
import { getSeatStatus, isEventBookable } from "@/lib/events";
import { cn, formatCurrency, formatDate, formatTime } from "@/lib/utils";
import type { EventItem } from "@/types/event";

export function EventCard({ event }: { event: EventItem }) {
  const { openBooking } = useBookingModal();
  const [favorite, setFavorite] = useState(false);

  const category = CATEGORIES[event.category];
  const seats = getSeatStatus(event);
  const bookable = isEventBookable(event);

  return (
    <article
      className={cn(
        "card-hover relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm",
        bookable && "cursor-pointer",
      )}
    >
      <EventCover event={event} className="h-48">
        <Badge className={cn("absolute left-4 top-4 bg-white/90 backdrop-blur-sm", category.badgeText)}>
          {category.emoji} {category.label}
        </Badge>
        <button
          type="button"
          onClick={() => setFavorite((f) => !f)}
          aria-pressed={favorite}
          aria-label={favorite ? "Remove from favourites" : "Add to favourites"}
          className={cn(
            "absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-all",
            favorite ? "text-red-500" : "text-gray-400 hover:text-red-500",
          )}
        >
          <Heart className={cn("h-4 w-4", favorite && "fill-current")} />
        </button>
      </EventCover>

      <div className="p-5">
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" /> {formatDate(event.dateTime)}
          </span>
          <span>•</span>
          <span>{formatTime(event.dateTime)}</span>
        </div>

        <h3 className="mb-1 font-display text-lg font-bold text-gray-900">
          {/* Stretched link: makes the whole card clickable without nesting interactive elements */}
          <Link href={`/events/${event.id}`} className="after:absolute after:inset-0">
            {event.name}
          </Link>
        </h3>

        <p className="mb-4 flex items-center gap-1 text-sm text-gray-500">
          <MapPin className="h-4 w-4" />
          {event.venue}
        </p>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <span className="text-2xl font-bold text-gray-900">{formatCurrency(event.ticketPrice, 0)}</span>
            <span className="text-sm text-gray-400">/ticket</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={cn("rounded-lg px-2 py-1 text-xs font-medium", seats.pill)}>
              {seats.label}
            </span>
            {bookable ? (
              <Button size="sm" className="relative z-10" onClick={() => openBooking(event)}>
                Book Now
              </Button>
            ) : (
              <span className="rounded-lg bg-gray-100 px-2 py-1 text-xs font-medium text-gray-500">
                {seats.tone === "sold-out" ? "Sold out" : "Started"}
              </span>
            )}
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-400">
          {event.seatsAvailable} of {event.totalSeats} tickets available
        </p>
      </div>
    </article>
  );
}
