import { QueryClient } from '@tanstack/react-query'
import type { ApiError } from '@/lib/api-error'

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: ApiError
  }
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: (failureCount, { status, timedOut }) =>
        failureCount < 2 && !timedOut && (!status || status === 429 || status >= 500),
    },
  },
})
