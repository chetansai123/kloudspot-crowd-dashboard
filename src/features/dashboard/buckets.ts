import type { LiveOccupancyEvent, OccupancyBucket } from '@/types/api'

export function trimLeadingEmpty<T>(buckets: T[], total: (bucket: T) => number) {
  const first = buckets.findIndex((bucket) => total(bucket) > 0)
  return first === -1 ? [] : buckets.slice(first)
}

export function averageOccupancy(buckets: OccupancyBucket[]) {
  const occupied = buckets.filter((bucket) => bucket.avg > 0)
  return occupied.reduce((sum, bucket) => sum + bucket.avg, 0) / (occupied.length || 1)
}

export const latestOccupancy = (buckets: OccupancyBucket[]) => buckets.at(-1)?.avg ?? 0

export const freshLive = (live: LiveOccupancyEvent | undefined, buckets: OccupancyBucket[]) =>
  live && live.ts > (buckets.at(-1)?.utc ?? 0) ? live : undefined
