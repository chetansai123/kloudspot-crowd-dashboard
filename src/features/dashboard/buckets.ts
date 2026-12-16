export function trimLeadingEmpty<T>(buckets: T[], total: (bucket: T) => number) {
  const first = buckets.findIndex((bucket) => total(bucket) > 0)
  return first === -1 ? [] : buckets.slice(first)
}
