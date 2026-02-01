/**
 * useServices Hook
 * Fetches available services using TanStack Query
 */
import { useQuery } from '@tanstack/react-query';
import { bookingApi } from '../services/bookingApi.js';

export function useServices() {
  const {
    data: services = [],
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const result = await bookingApi.getServices();
      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch services');
      }
      return result.data;
    },
  });

  return {
    services,
    loading,
    error: error?.message || null,
  };
}
