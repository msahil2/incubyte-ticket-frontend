"use client";

import { useState } from "react";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { PriceSummary } from "@/components/booking/PriceSummary";
import { useBookingModal } from "@/context/BookingModalProvider";
import { getSeatStatus } from "@/lib/events";
import { cn, formatCurrency, formatLongDate, formatTime } from "@/lib/utils";
import type { Event } from "@/types";

export function EventBookingCard({ event }: { event: Event }) {
  const { openBooking } = useBookingModal();
  const [quantity, setQuantity] = useState(1);

  const seats = getSeatStatus(event);
  const soldOut = seats.tone === "sold-out";
  const sellingFast = !soldOut && event.seatsLeft / event.totalSeats < 0.3;

  const timeRange = event.endsAt
    ? `${formatTime(event.startsAt)} - ${formatTime(event.endsAt)}`
    : formatTime(event.startsAt);

  return (
    <Card className="sticky top-24 p-6">
      <div className="mb-6">
        <div className="mb-1 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-gray-900">{formatCurrency(event.price, 0)}</span>
          <span className="text-gray-400">/ticket</span>
        </div>
        {event.attending && (
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2" aria-hidden="true">
              <div className="h-6 w-6 rounded-full border-2 border-white bg-brand-400" />
              <div className="h-6 w-6 rounded-full border-2 border-white bg-purple-400" />
              <div className="h-6 w-6 rounded-full border-2 border-white bg-pink-400" />
            </div>
            <span className="text-sm text-gray-500">{event.attending} attending</span>
          </div>
        )}
      </div>

      <div className="mb-6 space-y-4">
        <InfoRow icon={Calendar} tone="brand" title={formatLongDate(event.startsAt)} subtitle={timeRange} />
        <InfoRow icon={MapPin} tone="brand" title={event.venue} subtitle={event.city} />
        <InfoRow
          icon={Ticket}
          tone={soldOut ? "red" : "green"}
          title={soldOut ? "Sold out" : `${event.seatsLeft} seats available`}
          subtitle={soldOut ? "Check back for cancellations" : sellingFast ? "Selling fast!" : "Book your spot"}
          titleClassName={soldOut ? "text-red-700" : "text-green-700"}
        />
      </div>

      {!soldOut && (
        <>
          <div className="mb-6">
            <p className="mb-2 block text-sm font-medium text-gray-700">Number of Tickets</p>
            <QuantityStepper value={quantity} onChange={setQuantity} max={Math.min(10, event.seatsLeft)} />
          </div>
          <PriceSummary unitPrice={event.price} quantity={quantity} className="mb-6" />
        </>
      )}

      <Button
        variant="gradient"
        size="lg"
        fullWidth
        disabled={soldOut}
        onClick={() => openBooking(event, quantity)}
      >
        {soldOut ? "Sold Out" : "Book Tickets Now"}
      </Button>
      <p className="mt-3 text-center text-xs text-gray-400">Free cancellation up to 48 hours before the event</p>
    </Card>
  );
}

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
