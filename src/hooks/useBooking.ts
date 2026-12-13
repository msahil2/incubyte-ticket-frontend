"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cancelBooking, getMyBookings } from "@/api/domains/bookings";
import { eventKeys } from "@/hooks/useEvent";
import { useAuth } from "@/hooks/useAuth";

// Same root key that useBookTickets already invalidates, so a new booking refreshes this list
export const bookingKeys = {
  all: ["bookings"] as const,
  me: ["bookings", "me"] as const,
};

export function useMyBookings() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: bookingKeys.me,
    queryFn: getMyBookings,
    select: (res) => res.data,
    enabled: isAuthenticated, // don't fire (and 401) before the user is known
  });
}

export function useCancelBooking() {
  const qc = useQueryClient();
  const refresh = () => {
    qc.invalidateQueries({ queryKey: bookingKeys.all }); // status + canCancel
    qc.invalidateQueries({ queryKey: eventKeys.all }); // seats were returned to the event
  };

  return useMutation({
    mutationFn: cancelBooking,
    onSuccess: refresh,
    // ALREADY_CANCELLED / EVENT_ALREADY_STARTED mean the list is stale, so refresh it too
    onError: refresh,
  });
}