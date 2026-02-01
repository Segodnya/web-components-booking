/**
 * useSlots Hook
 * Manages slot loading and selection state using TanStack Query
 */
import { useState } from 'preact/hooks';
import { useQuery } from '@tanstack/react-query';
import { bookingApi } from '../services/bookingApi.js';

export function useSlots(duration = 60) {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [date, setDate] = useState(null);

  const {
    data: slots = [],
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['slots', date, duration],
    queryFn: async () => {
      if (!date) return [];
      const result = await bookingApi.getAvailableSlots(date, duration);
      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch slots');
      }
      return result.data;
    },
    enabled: !!date, // Only run query when date is set
  });

  const loadSlots = (newDate) => {
    setDate(newDate);
  };

  return {
    slots,
    selectedSlot,
    setSelectedSlot,
    loading,
    error: error?.message || null,
    loadSlots,
  };
}
