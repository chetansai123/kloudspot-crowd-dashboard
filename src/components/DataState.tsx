import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import type { ApiError } from '@/lib/api-error'

type Props<T> = {
  query: UseQueryResult<T, ApiError>
  children: (data: T) => ReactNode
  isEmpty?: (data: T) => boolean
  emptyMessage?: string
  className?: string
}

export function DataState<T>({
  query,
  children,
  isEmpty,
  emptyMessage = 'No data for this day.',
  className = 'h-24',
}: Props<T>) {
  const { data, error, refetch } = query

  if (data === undefined) {
    if (!error) {
      return (
        <div
          role="status"
          aria-label="Loading"
          className={`animate-pulse rounded-md bg-line/70 ${className}`}
        />
      )
    }
    return (
      <div role="alert" className={`grid place-content-center gap-2 text-center ${className}`}>
        <p className="text-sm text-muted">{error.message}</p>
        <button type="button" onClick={() => refetch()} className="text-sm font-medium text-brand">
          Try again
        </button>
      </div>
    )
  }

  if (isEmpty?.(data)) {
    return (
      <p className={`grid place-content-center text-sm text-muted ${className}`}>{emptyMessage}</p>
    )
  }

  return children(data)
}
