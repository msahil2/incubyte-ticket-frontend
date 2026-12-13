"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Select } from "@/components/ui/Field";
import { BookingCard } from "./BookingCard";
import { BookingStats } from "./BookingStats";
import { CancelBookingModal } from "./CancelBookingModal";
import { useToast } from "@/context/ToastProvider";
import { useCancelBooking, useMyBookings } from "@/hooks/useBooking";
import { toBookingView, type BookingView } from "@/lib/bookingAdapter";
import { getErrorMessage } from "@/lib/format";

type StatusFilter = "all" | "confirmed" | "cancelled";

export function BookingsView() {
  const { data, isPending, isError, error, refetch } = useMyBookings();
  const cancel = useCancelBooking();
  const { showToast } = useToast();

  const [filter, setFilter] = useState<StatusFilter>("all");
  const [pendingCancel, setPendingCancel] = useState<BookingView | null>(null);

  const bookings = useMemo(() => (data ?? []).map(toBookingView), [data]);
  const visible = bookings.filter((b) => filter === "all" || b.status === filter);

  const closeModal = () => {
    setPendingCancel(null);
    cancel.reset();
  };

  const confirmCancel = () => {
    if (!pendingCancel) return;
    cancel.mutate(pendingCancel.id, {
      onSuccess: () => {
        closeModal();
        showToast("Booking Cancelled", "Your booking has been cancelled. Tickets returned.");
      },
      // on error the modal stays open and shows the message
    });
  };

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="mt-1 text-gray-500">Manage your event tickets and reservations</p>
        </div>
        <Select
          aria-label="Filter bookings"
          value={filter}
          onChange={(e) => setFilter(e.target.value as StatusFilter)}
          className="py-2.5"
        >
          <option value="all">All Bookings</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </Select>
      </div>

      {isPending ? (
        <p className="py-16 text-center text-sm text-gray-500">Loading your bookings…</p>
      ) : isError ? (
        <div role="alert" className="rounded-2xl border border-red-100 bg-red-50 py-10 text-center">
          <p className="text-sm text-red-700">{getErrorMessage(error)}</p>
          <button onClick={() => refetch()} className="mt-3 text-sm font-medium text-red-700 underline">
            Try again
          </button>
        </div>
      ) : (
        <>
          <BookingStats bookings={bookings} />

          {visible.length > 0 ? (
            <div className="space-y-4">
              {visible.map((booking) => (
                <BookingCard key={booking.id} booking={booking} onCancel={setPendingCancel} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center text-sm text-gray-500">
              {bookings.length === 0 ? "You have no bookings yet." : "No bookings match this filter."}
            </p>
          )}
        </>
      )}

      <CancelBookingModal
        open={!!pendingCancel}
        onClose={closeModal}
        onConfirm={confirmCancel}
        isLoading={cancel.isPending}
        error={cancel.isError ? getErrorMessage(cancel.error) : null}
      />
    </Container>
  );
}