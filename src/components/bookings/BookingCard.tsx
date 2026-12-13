import Link from "next/link";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EventCover } from "@/components/events/EventCover";
import { cn, formatCurrency, formatDate, formatTime } from "@/lib/utils";
import type { BookingView } from "@/lib/bookingAdapter";

interface BookingCardProps {
  booking: BookingView;
  onCancel: (booking: BookingView) => void;
}

export function BookingCard({ booking, onCancel }: BookingCardProps) {
  const { event } = booking;
  const cancelled = booking.status === "cancelled";

  return (
    <article
      className={cn(
        "overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm",
        cancelled ? "opacity-75" : "transition-all hover:shadow-md",
      )}
    >
      <div className="flex flex-col sm:flex-row">
        {event ? (
          <EventCover
            event={event}
            grayscale={cancelled}
            className="h-32 flex-shrink-0 sm:h-auto sm:w-48"
          />
        ) : (
          <div className="flex h-32 flex-shrink-0 items-center justify-center bg-gray-100 sm:h-auto sm:w-48">
            <Ticket className="h-8 w-8 text-gray-300" />
          </div>
        )}

        <div className="flex-1 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <Badge className={cancelled ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}>
                  {cancelled ? "✕ Cancelled" : "✓ Confirmed"}
                </Badge>
                <span className="text-xs text-gray-400">{booking.reference}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-gray-900">
                {event?.name ?? "Event no longer available"}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {event
                    ? `${formatDate(event.dateTime)} • ${formatTime(event.dateTime)}`
                    : "No event date"}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {event?.venue ?? "Event removed"}
                </span>
              </div>
            </div>

            <div className="flex-shrink-0 text-right">
              <p className={cn("text-2xl font-bold", cancelled ? "text-gray-400 line-through" : "text-gray-900")}>
                {formatCurrency(booking.totalPrice, 0)}
              </p>
              <p className={cn("text-xs", cancelled ? "text-gray-400" : "text-gray-500")}>
                {booking.tickets} {booking.tickets === 1 ? "ticket" : "tickets"} ×{" "}
                {formatCurrency(booking.unitPrice, 0)}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                {cancelled && booking.cancelledAt
                  ? `Cancelled: ${formatDate(booking.cancelledAt)}`
                  : `Booked: ${formatDate(booking.bookedAt)}`}
              </p>
            </div>
          </div>

          {!cancelled && (
            <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4">
              {event && (
                <Link
                  href={`/events/${event.id}`}
                  className="rounded-xl bg-brand-50 px-4 py-2 text-sm font-medium text-brand-600 transition-all hover:bg-brand-100"
                >
                  View Details
                </Link>
              )}
              {booking.canCancel && (
                <Button
                  variant="danger-soft"
                  size="sm"
                  className="font-medium"
                  onClick={() => onCancel(booking)}
                >
                  Cancel Booking
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
