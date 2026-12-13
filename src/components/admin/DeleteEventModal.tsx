"use client";

import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useDeleteEvent } from "@/hooks/useEvent";
import { getErrorMessage } from "@/lib/format";
import type { EventItem } from "@/types/event";

interface DeleteEventModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export function DeleteEventModal({ event, onClose }: DeleteEventModalProps) {
  const deleteEvent = useDeleteEvent();

  if (!event) return null;

  const handleDelete = async () => {
    try {
      await deleteEvent.mutateAsync(event.id);
      toast.success("Event deleted", { description: event.name });
      onClose();
    } catch (error) {
      toast.error("Could not delete event", { description: getErrorMessage(error) });
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      maxWidth="max-w-sm"
      showCloseButton={false}
      labelledBy="delete-event-title"
      className="p-6 text-center sm:p-8"
    >
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
        <AlertTriangle className="h-8 w-8 text-red-600" />
      </div>
      <h3 id="delete-event-title" className="mb-2 font-display text-xl font-bold text-gray-900">
        Delete Event?
      </h3>
      <p className="mb-6 text-sm text-gray-500">
        <span className="font-medium text-gray-700">{event.name}</span> will be permanently
        removed. Existing bookings will show the event as unavailable.
      </p>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onClose} disabled={deleteEvent.isPending}>
          Keep Event
        </Button>
        <Button variant="danger" className="flex-1" onClick={handleDelete} disabled={deleteEvent.isPending}>
          {deleteEvent.isPending ? "Deleting…" : "Yes, Delete"}
        </Button>
      </div>
    </Modal>
  );
}
