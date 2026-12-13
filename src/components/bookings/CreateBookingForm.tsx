"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Calendar, Loader2, MapPin, Ticket, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Field";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { PriceSummary } from "@/components/booking/PriceSummary";
import { useBookTickets, useEvents } from "@/hooks/useEvent";
import { getSeatStatus, isEventBookable, isEventStarted } from "@/lib/events";
import { getErrorMessage } from "@/lib/format";
import {
  formatCurrency,
  formatDate,
  formatTime,
  MAX_TICKETS_PER_BOOKING,
} from "@/lib/utils";

export function CreateBookingForm() {
  const router = useRouter();
  const { data, isPending, isError, error, refetch } = useEvents(1, 100);
  const bookTickets = useBookTickets();

  const events = useMemo(() => data?.data ?? [], [data]);
  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (events.length === 0) return;
    if (selectedId && events.some((event) => event.id === selectedId)) return;

    const firstBookable = events.find(isEventBookable) ?? events[0];
    setSelectedId(firstBookable.id);
  }, [events, selectedId]);

  const selected = events.find((event) => event.id === selectedId) ?? null;
  const maxTickets = selected
    ? Math.max(1, Math.min(MAX_TICKETS_PER_BOOKING, selected.seatsAvailable))
    : 1;

  useEffect(() => {
    setQuantity((current) => Math.min(current, maxTickets));
  }, [maxTickets]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selected) {
      toast.error("Choose an event first");
      return;
    }

    if (!isEventBookable(selected)) {
      toast.error("This event is not available for booking");
      return;
    }

    try {
      const booking = await bookTickets.mutateAsync({
        id: selected.id,
        tickets: quantity,
      });

      toast.success(
        `${booking.tickets} ticket${booking.tickets === 1 ? "" : "s"} booked`,
        {
          description: `Reference #${booking.id
            .slice(-8)
            .toUpperCase()} · ${selected.name}`,
        }
      );

      router.push("/bookings");
    } catch (bookingError) {
      toast.error("Booking failed", {
        description: getErrorMessage(bookingError),
      });
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center" role="status">
        <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
      </div>
    );
  }

  if (isError) {
    return (
      <Card className="p-10 text-center">
        <WifiOff className="mx-auto mb-3 h-8 w-8 text-red-400" />
        <p className="font-semibold text-gray-900">Could not load events</p>
        <p className="mt-1 text-sm text-gray-500">{getErrorMessage(error)}</p>
        <Button className="mt-4" onClick={() => refetch()}>
          Try again
        </Button>
      </Card>
    );
  }

  if (events.length === 0) {
    return (
      <Card className="p-10 text-center">
        <Ticket className="mx-auto mb-3 h-8 w-8 text-gray-300" />
        <p className="font-semibold text-gray-900">No events available</p>
        <p className="mt-1 text-sm text-gray-500">
          There are no events to book right now. Check back later.
        </p>
        <Link href="/events" className="mt-4 inline-block">
          <Button variant="outline">Browse events</Button>
        </Link>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <form onSubmit={handleSubmit}>
        <div className="border-b border-gray-100 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">Book Tickets</h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose an event and the number of tickets you want.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-3">
            <Select
              label="Event"
              value={selectedId}
              onChange={(event) => setSelectedId(event.target.value)}
              required
            >
              <option value="" disabled>
                Select an event
              </option>
              {events.map((event) => {
                const status = !isEventBookable(event)
                  ? isEventStarted(event)
                    ? " — started"
                    : " — sold out"
                  : "";

                return (
                  <option key={event.id} value={event.id}>
                    {event.name}{status}
                  </option>
                );
              })}
            </Select>

            {selected && (
              <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                      {selected.code}
                    </p>
                    <h3 className="font-display text-lg font-bold text-gray-900">
                      {selected.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                      <MapPin className="h-4 w-4" /> {selected.venue}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" /> {formatDate(selected.dateTime)} ·{" "}
                      {formatTime(selected.dateTime)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900">
                      {formatCurrency(selected.ticketPrice, 0)}
                    </p>
                    <p className="text-xs text-gray-500">per ticket</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-lg px-2 py-1 text-xs font-medium ${
                      getSeatStatus(selected).pill
                    }`}
                  >
                    {getSeatStatus(selected).label}
                  </span>
                  <span className="rounded-lg bg-white px-2 py-1 text-xs font-medium text-gray-500">
                    {selected.seatsAvailable} of {selected.totalSeats} tickets available
                  </span>
                </div>
              </div>
            )}

            <div>
              <p className="mb-2 block text-sm font-medium text-gray-700">
                Number of Tickets
              </p>
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                max={maxTickets}
                disabled={!selected || !isEventBookable(selected) || bookTickets.isPending}
              />
            </div>

            <div className="rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-700">
              <p className="font-medium">Ticket availability updates live</p>
              <p className="mt-1 text-brand-600/80">
                Available tickets are reduced immediately after a successful booking.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h3 className="font-display text-lg font-bold text-gray-900">Order Summary</h3>

              {selected ? (
                <>
                  <PriceSummary
                    unitPrice={selected.ticketPrice}
                    quantity={quantity}
                    variant="boxed"
                  />
                  <Button
                    type="submit"
                    variant="gradient"
                    size="lg"
                    fullWidth
                    disabled={!isEventBookable(selected) || bookTickets.isPending}
                  >
                    {bookTickets.isPending
                      ? "Booking…"
                      : `Book ${quantity} Ticket${quantity === 1 ? "" : "s"}`}
                  </Button>
                </>
              ) : (
                <p className="text-sm text-gray-500">Select an event to see the price.</p>
              )}

              <p className="text-center text-xs text-gray-400">
                You can cancel your booking before the event starts.
              </p>
            </div>
          </div>
        </div>
      </form>
    </Card>
  );
}
