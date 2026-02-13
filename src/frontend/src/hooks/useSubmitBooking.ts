import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Time } from '../backend';

interface BookingData {
  name: string;
  contactInfo: string;
  preferredDateTime: Time;
  roomType: string;
  additionalRequests: string;
}

export function useSubmitBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: BookingData) => {
      if (!actor) {
        throw new Error('Backend actor not initialized');
      }

      await actor.submitBookingRequest(
        data.name,
        data.contactInfo,
        data.preferredDateTime,
        data.roomType,
        data.additionalRequests
      );
    },
    onSuccess: () => {
      // Invalidate bookings query if we add a list view later
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}
