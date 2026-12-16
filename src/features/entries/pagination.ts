export function pageItems(page: number, totalPages: number): (number | 'gap')[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1)

  const start = Math.max(2, Math.min(page - 1, totalPages - 3))
  const middle = [start, start + 1, start + 2]

  return [
    1,
    ...(start > 2 ? (['gap'] as const) : []),
    ...middle,
    ...(start + 2 < totalPages - 1 ? (['gap'] as const) : []),
    totalPages,
  ]
}
