"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ticket } from "lucide-react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { PriceSummary } from "./PriceSummary";
import { useBookTickets } from "@/hooks/useEvent";
import { useAuth } from "@/hooks/useAuth";
import { getSeatStatus, isEventStarted } from "@/lib/events";
import { getErrorMessage } from "@/lib/format";
import { formatCurrency, formatDate, formatTime, MAX_TICKETS_PER_BOOKING } from "@/lib/utils";
import type { EventItem } from "@/types/event";

interface BookingModalProps {
  event: EventItem | null;
  initialQuantity?: number;
  onClose: () => void;
}

export function BookingModal({ event, initialQuantity = 1, onClose }: BookingModalProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const bookTickets = useBookTickets();

  const maxTickets = event
    ? Math.max(1, Math.min(MAX_TICKETS_PER_BOOKING, event.seatsAvailable))
    : 1;
  const [quantity, setQuantity] = useState(Math.min(initialQuantity, maxTickets));

  if (!event) return null;

  const seats = getSeatStatus(event);
  const started = isEventStarted(event);
  const soldOut = seats.tone === "sold-out";
  const canBook = isAuthenticated && !started && !soldOut && event.seatsAvailable > 0;

  const handleConfirm = async () => {
    if (!isAuthenticated) {
      router.push(`/auth?next=${encodeURIComponent(`/events/${event.id}`)}`);
      return;
    }

    try {
      const booking = await bookTickets.mutateAsync({
        id: event.id,
        tickets: quantity,
      });

      toast.success(
        `${booking.tickets} ticket${booking.tickets === 1 ? "" : "s"} booked`,
        { description: `Your booking reference is #${booking.id.slice(-8).toUpperCase()}.` }
      );
      onClose();
    } catch (error) {
      toast.error("Booking failed", { description: getErrorMessage(error) });
    }
  };

  return (
    <Modal open onClose={onClose} labelledBy="booking-modal-title" className="p-6 sm:p-8">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-purple-100">
          <Ticket className="h-8 w-8 text-brand-600" />
        </div>
        <h3 id="booking-modal-title" className="font-display text-xl font-bold text-gray-900">
          {event.name}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {formatDate(event.dateTime)} · {formatTime(event.dateTime)} · {event.venue}
        </p>
        <p className="mt-2 text-sm font-medium text-gray-700">
          {formatCurrency(event.ticketPrice, 0)} per ticket · {event.seatsAvailable} available
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-2 block text-sm font-medium text-gray-700">Number of Tickets</p>
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            max={maxTickets}
            size="lg"
            disabled={!canBook || bookTickets.isPending}
          />
          <p className="mt-2 text-center text-xs text-gray-400">
            {event.seatsAvailable} of {event.totalSeats} tickets remaining
          </p>
        </div>

        <PriceSummary
          unitPrice={event.ticketPrice}
          quantity={quantity}
          variant="boxed"
        />

        {!canBook && (
          <p role="alert" className="rounded-xl bg-amber-50 px-3 py-2 text-center text-sm text-amber-700">
            {soldOut
              ? "This event is sold out."
              : started
                ? "Booking is closed because the event has started."
                : "Please sign in to book tickets."}
          </p>
        )}

        <Button
          variant="gradient"
          size="lg"
          fullWidth
          onClick={handleConfirm}
          disabled={!canBook || bookTickets.isPending}
        >
          {bookTickets.isPending
            ? "Booking…"
            : `Confirm Booking · ${formatCurrency(event.ticketPrice * quantity, 0)}`}
        </Button>
        <p className="text-center text-xs text-gray-400">
          Tickets are deducted immediately. You can cancel before the event starts.
        </p>
      </div>
    </Modal>
  );
}
