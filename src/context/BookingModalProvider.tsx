"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { BookingModal } from "@/components/booking/BookingModal";
import type { EventItem } from "@/types/event";

interface BookingModalContextValue {
  openBooking: (event: EventItem, initialQuantity?: number) => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ event: EventItem; quantity: number } | null>(null);

  const openBooking = useCallback(
    (event: EventItem, initialQuantity = 1) => setState({ event, quantity: initialQuantity }),
    [],
  );
  const close = useCallback(() => setState(null), []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      <BookingModal
        key={state?.event.id ?? "closed"}
        event={state?.event ?? null}
        initialQuantity={state?.quantity ?? 1}
        onClose={close}
      />
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) throw new Error("useBookingModal must be used within <BookingModalProvider>");
  return ctx;
}