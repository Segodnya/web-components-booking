/**
 * useSlots Hook
 * Manages slot loading and selection state
 */
import { useState, useEffect } from 'preact/hooks';
import { bookingApi } from '../services/bookingApi.js';

export function useSlots(duration = 60) {
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadSlots = async (date) => {
    if (!date) return;
    setLoading(true);
    setError(null);
    try {
      const result = await bookingApi.getAvailableSlots(date, duration);
      if (result.success) {
        setSlots(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load slots');
    } finally {
      setLoading(false);
    }
  };

  return {
    slots,
    selectedSlot,
    setSelectedSlot,
    loading,
    error,
    loadSlots,
  };
}
