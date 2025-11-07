/**
 * @fileoverview React Query provider configuration
 * @module lib/providers/query-provider
 */

'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';

/**
 * Props for QueryProvider component
 */
interface QueryProviderProps {
  children: ReactNode;
}

/**
 * React Query provider component
 * 
 * Wraps the application with QueryClientProvider for server state management
 * 
 * @param props - Component props
 * @returns QueryClientProvider wrapper
 */
export const QueryProvider = ({ children }: QueryProviderProps): JSX.Element => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
            refetchOnWindowFocus: false,
            retry: 1,
          },
          mutations: {
            retry: 0,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};
