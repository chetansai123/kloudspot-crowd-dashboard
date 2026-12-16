export function pageItems(page: number, totalPages: number): (number | 'gap')[] {
  if (totalPages <= 4) return Array.from({ length: totalPages }, (_, index) => index + 1)

  const start = Math.max(1, Math.min(page - 1, totalPages - 2))
  const end = start + 2

  return [
    ...(start > 1 ? [1] : []),
    ...(start > 2 ? (['gap'] as const) : []),
    start,
    start + 1,
    end,
    ...(end < totalPages - 1 ? (['gap'] as const) : []),
    ...(end < totalPages ? [totalPages] : []),
  ]
}
