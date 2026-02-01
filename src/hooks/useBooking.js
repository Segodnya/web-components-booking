/**
 * useBooking Hook
 * Handles booking submission using TanStack Query mutations
 */
import { useMutation } from '@tanstack/react-query';
import { bookingApi } from '../services/bookingApi.js';

export function useBooking() {
  const { mutate, mutateAsync, isPending, error, reset } = useMutation({
    mutationFn: async (bookingData) => {
      const result = await bookingApi.submitBooking(bookingData);
      if (!result.success) {
        throw new Error(result.error || 'Failed to submit booking');
      }
      return result;
    },
  });

  return {
    submitBooking: mutate,
    submitBookingAsync: mutateAsync,
    isSubmitting: isPending,
    error: error?.message || null,
    reset,
  };
}
