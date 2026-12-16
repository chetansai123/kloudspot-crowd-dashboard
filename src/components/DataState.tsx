import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import type { ApiError } from '@/lib/api-error'

type Props<T> = {
  query: UseQueryResult<T, ApiError>
  children?: (data: T) => ReactNode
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
  const { data, error, fetchStatus, refetch } = query

  if (data === undefined) {
    if (!error && fetchStatus !== 'paused') {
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
        <p className="text-sm text-muted">{error?.message ?? 'You’re offline.'}</p>
        <button type="button" onClick={() => refetch()} className="text-sm font-medium text-brand">
          Retry
        </button>
      </div>
    )
  }

  const staleReason = error ? 'Couldn’t refresh.' : fetchStatus === 'paused' && 'You’re offline.'

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
      {isEmpty?.(data) ? (
        <p className={`grid place-content-center text-sm text-muted ${className}`}>
          {emptyMessage}
        </p>
      ) : (
        children?.(data)
      )}
      {staleReason && (
        <p role="status" className="text-center text-xs text-down">
          {staleReason} Showing the last data.{' '}
          <button type="button" onClick={() => refetch()} className="font-medium underline">
            Retry
          </button>
        </p>
      )}
    </div>
  )
}
