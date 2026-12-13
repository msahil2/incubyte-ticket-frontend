"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AddEventModal } from "./AddEventModal";
import { AdminStats } from "./AdminStats";
import { EventsTable } from "./EventsTable";
import type { adminStats } from "@/lib/data";
import type { Event } from "@/types";

export function AdminDashboard({ events, stats }: { events: Event[]; stats: typeof adminStats }) {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-1 text-gray-500">Manage events, bookings, and system settings</p>
        </div>
        <Button variant="gradient" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" /> Add New Event
        </Button>
      </div>

      <AdminStats stats={stats} />
      <EventsTable events={events} />
      <AddEventModal open={addOpen} onClose={() => setAddOpen(false)} />
    </Container>
  );
}
