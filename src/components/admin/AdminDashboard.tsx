"use client";

import { useMemo, useState } from "react";
import { Loader2, Plus, RefreshCw, WifiOff } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AdminStats, type AdminStat } from "./AdminStats";
import { EventsTable } from "./EventsTable";
import { AddEventModal } from "./AddEventModal";
import { EditEventModal } from "./EditEventModal";
import { AddSeatsModal } from "./AddSeatsModal";
import { DeleteEventModal } from "./DeleteEventModal";
import { useEvents } from "@/hooks/useEvent";
import { getErrorMessage } from "@/lib/format";
import type { EventItem } from "@/types/event";

export function AdminDashboard() {
  const { data, isPending, isError, error, refetch, isFetching } = useEvents(1, 100);

  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [addingSeats, setAddingSeats] = useState<EventItem | null>(null);
  const [deleting, setDeleting] = useState<EventItem | null>(null);

  const events = useMemo(() => data?.data ?? [], [data]);

  const stats = useMemo<AdminStat[]>(() => {
    const ticketsSold = events.reduce(
      (sum, event) => sum + Math.max(0, event.totalSeats - event.seatsAvailable),
      0
    );
    const ticketsAvailable = events.reduce(
      (sum, event) => sum + event.seatsAvailable,
      0
    );
    const revenue = events.reduce(
      (sum, event) =>
        sum +
        Math.max(0, event.totalSeats - event.seatsAvailable) * event.ticketPrice,
      0
    );

    return [
      {
        key: "events",
        label: "Total Events",
        value: String(events.length),
        icon: "calendar",
        tone: "brand",
      },
      {
        key: "tickets-sold",
        label: "Tickets Sold",
        value: String(ticketsSold),
        icon: "ticket",
        tone: "green",
      },
      {
        key: "tickets-available",
        label: "Tickets Available",
        value: String(ticketsAvailable),
        icon: "users",
        tone: "purple",
      },
      {
        key: "revenue",
        label: "Ticket Revenue",
        value: new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(revenue),
        icon: "dollar",
        tone: "amber",
      },
    ];
  }, [events]);

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-1 text-gray-500">
            Manage events, ticket availability and seat inventory
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="gradient" onClick={() => setCreating(true)}>
            <Plus className="h-4 w-4" />
            Add Event
          </Button>
          <Button variant="outline" onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Refresh
          </Button>
        </div>
      </div>

      {isPending ? (
        <div className="flex min-h-[40vh] items-center justify-center" role="status">
          <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
        </div>
      ) : isError ? (
        <div role="alert" className="rounded-2xl border border-red-100 bg-red-50 py-12 text-center">
          <WifiOff className="mx-auto mb-3 h-8 w-8 text-red-400" />
          <p className="font-semibold text-red-800">Could not load the dashboard</p>
          <p className="mt-1 text-sm text-red-700">{getErrorMessage(error)}</p>
          <Button className="mt-4" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <AdminStats stats={stats} />
          <EventsTable
            events={events}
            onEdit={setEditing}
            onAddSeats={setAddingSeats}
            onDelete={setDeleting}
          />
        </>
      )}

      {creating && <AddEventModal onClose={() => setCreating(false)} />}
      <EditEventModal
        key={editing?.id ?? "edit-closed"}
        event={editing}
        onClose={() => setEditing(null)}
      />
      <AddSeatsModal
        key={addingSeats?.id ?? "seats-closed"}
        event={addingSeats}
        onClose={() => setAddingSeats(null)}
      />
      <DeleteEventModal
        event={deleting}
        onClose={() => setDeleting(null)}
      />
    </Container>
  );
}
