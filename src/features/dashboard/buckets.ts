export function trimLeadingEmpty<T>(buckets: T[], total: (bucket: T) => number) {
  const first = buckets.findIndex((bucket) => total(bucket) > 0)
  return first === -1 ? [] : buckets.slice(first)
}

export function averageOccupancy(buckets: { avg: number }[]) {
  const occupied = buckets.filter((bucket) => bucket.avg > 0)
  return occupied.reduce((sum, bucket) => sum + bucket.avg, 0) / (occupied.length || 1)
}
