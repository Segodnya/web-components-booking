/**
 * QueryClientProvider Component
 * Provides TanStack Query client to the entire app
 */
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient.js';

export function QueryClientWrapper({ children }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
