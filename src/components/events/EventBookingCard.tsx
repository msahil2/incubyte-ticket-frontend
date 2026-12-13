"use client";

import { useState } from "react";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { PriceSummary } from "@/components/booking/PriceSummary";
import { useBookingModal } from "@/context/BookingModalProvider";
import { getSeatStatus, isEventStarted } from "@/lib/events";
import { cn, formatCurrency, formatLongDate, formatTime, MAX_TICKETS_PER_BOOKING } from "@/lib/utils";
import type { EventItem } from "@/types/event";

export function EventBookingCard({ event }: { event: EventItem }) {
  const { openBooking } = useBookingModal();
  const [quantity, setQuantity] = useState(1);

  const seats = getSeatStatus(event);
  const soldOut = seats.tone === "sold-out";
  const started = isEventStarted(event);
  const sellingFast =
    !soldOut && event.totalSeats > 0 && event.seatsAvailable / event.totalSeats < 0.3;
  const maxTickets = Math.min(MAX_TICKETS_PER_BOOKING, event.seatsAvailable);
  const bookable = !soldOut && !started && maxTickets > 0;
  const safeQuantity = Math.min(quantity, Math.max(1, maxTickets));

  return (
    <Card className="sticky top-24 p-6">
      <div className="mb-6">
        <div className="mb-1 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-gray-900">
            {formatCurrency(event.ticketPrice, 0)}
          </span>
          <span className="text-gray-400">/ticket</span>
        </div>
        <p className="text-sm text-gray-500">{event.totalSeats} total tickets</p>
      </div>

      <div className="mb-6 space-y-4">
        <InfoRow
          icon={Calendar}
          tone="brand"
          title={formatLongDate(event.dateTime)}
          subtitle={formatTime(event.dateTime)}
        />
        <InfoRow icon={MapPin} tone="brand" title={event.venue} subtitle={event.code} />
        <InfoRow
          icon={Ticket}
          tone={soldOut || started ? "red" : "green"}
          title={
            soldOut
              ? "Sold out"
              : started
                ? "Event has started"
                : `${event.seatsAvailable} tickets available`
          }
          subtitle={
            soldOut
              ? "Check back for cancellations"
              : started
                ? "Booking is closed"
                : sellingFast
                  ? "Selling fast!"
                  : "Book your spot"
          }
          titleClassName={soldOut || started ? "text-red-700" : "text-green-700"}
        />
      </div>

      {bookable && (
        <>
          <div className="mb-6">
            <p className="mb-2 block text-sm font-medium text-gray-700">Number of Tickets</p>
            <QuantityStepper value={safeQuantity} onChange={setQuantity} max={maxTickets} />
            <p className="mt-2 text-xs text-gray-400">
              Maximum {maxTickets} ticket{maxTickets === 1 ? "" : "s"} for this event
            </p>
          </div>
          <PriceSummary unitPrice={event.ticketPrice} quantity={safeQuantity} className="mb-6" />
        </>
      )}

      <Button
        variant="gradient"
        size="lg"
        fullWidth
        disabled={!bookable}
        onClick={() => openBooking(event, safeQuantity)}
      >
        {soldOut ? "Sold Out" : started ? "Booking Closed" : "Book Tickets Now"}
      </Button>
      <p className="mt-3 text-center text-xs text-gray-400">
        {bookedCountLabel(event)}
      </p>
    </Card>
  );
}

const bookedCountLabel = (event: EventItem) => {
  const booked = Math.max(0, event.totalSeats - event.seatsAvailable);
  return `${booked} ticket${booked === 1 ? "" : "s"} booked · ${event.seatsAvailable} remaining`;
};

const TONES = {
  brand: "bg-brand-100 text-brand-600",
  green: "bg-green-100 text-green-600",
  red: "bg-red-100 text-red-600",
} as const;

function InfoRow({
  icon: Icon,
  tone,
  title,
  subtitle,
  titleClassName = "text-gray-900",
}: {
  icon: typeof Calendar;
  tone: keyof typeof TONES;
  title: string;
  subtitle: string;
  titleClassName?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
      <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", TONES[tone])}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className={cn("text-sm font-semibold", titleClassName)}>{title}</p>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}
