"use client";

import { useState } from "react";
import { Ticket } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { PriceSummary } from "./PriceSummary";
import { useToast } from "@/context/ToastProvider";
import type { EventItem } from "@/types/event";

interface BookingModalProps {
  event: EventItem | null;
  initialQuantity?: number;
  onClose: () => void;
}

export function BookingModal({ event, initialQuantity = 1, onClose }: BookingModalProps) {
  const [quantity, setQuantity] = useState(initialQuantity);
  const { showToast } = useToast();

  const handleConfirm = () => {
    // TODO: call your booking API here, e.g. bookTickets({ id: event.id, tickets: quantity })
    onClose();
    showToast("Booking Confirmed!", "Your tickets have been booked successfully.");
  };

  return (
    <Modal open={!!event} onClose={onClose} labelledBy="booking-modal-title" className="p-6 sm:p-8">
      {event && (
        <>
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-purple-100">
              <Ticket className="h-8 w-8 text-brand-600" />
            </div>
            <h3 id="booking-modal-title" className="font-display text-xl font-bold text-gray-900">
              {event.name}
            </h3>
            <p className="mt-1 text-sm text-gray-500">Select the number of tickets</p>
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-2 block text-sm font-medium text-gray-700">Number of Tickets</p>
              <QuantityStepper value={quantity} onChange={setQuantity} size="lg" />
            </div>
            <PriceSummary unitPrice={event.ticketPrice} quantity={quantity} variant="boxed" />
            <Button variant="gradient" size="lg" fullWidth onClick={handleConfirm}>
              Confirm Booking
            </Button>
            <p className="text-center text-xs text-gray-400">You can cancel up to 48 hours before the event</p>
          </div>
        </>
      )}
    </Modal>
  );
}