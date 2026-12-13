"use client";

import { AlertTriangle } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

interface CancelBookingModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
  error?: string | null;
}

export function CancelBookingModal({ open, onClose, onConfirm, isLoading = false, error = null }: CancelBookingModalProps) {
  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-sm" showCloseButton={false} labelledBy="cancel-title" className="p-6 text-center sm:p-8">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
        <AlertTriangle className="h-8 w-8 text-red-600" />
      </div>
      <h3 id="cancel-title" className="mb-2 font-display text-xl font-bold text-gray-900">
        Cancel Booking?
      </h3>
      <p className="mb-6 text-sm text-gray-500">
        Are you sure you want to cancel this booking? This action cannot be undone and tickets will be returned to the pool.
      </p>

      {error && (
        <p role="alert" className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onClose} disabled={isLoading}>
          Keep Booking
        </Button>
        <Button variant="danger" className="flex-1" onClick={onConfirm} disabled={isLoading}>
          {isLoading ? "Cancelling…" : "Yes, Cancel"}
        </Button>
      </div>
    </Modal>
  );
}