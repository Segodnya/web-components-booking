/**
 * useManagers Hook
 * Fetches available managers using TanStack Query
 */
import { useQuery } from '@tanstack/react-query';
import { bookingApi } from '../services/bookingApi.js';

export function useManagers() {
  const {
    data: managers = [],
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['managers'],
    queryFn: async () => {
      const result = await bookingApi.getManagers();
      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch managers');
      }
      return result.data;
    },
  });

  return {
    managers,
    loading,
    error: error?.message || null,
  };
}
