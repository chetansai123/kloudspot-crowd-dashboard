const pad = (value: number) => String(value).padStart(2, '0')

export const formatCount = (value: number) => Math.round(value).toLocaleString('en-US')

export function formatDwellLong(minutes: number) {
  const seconds = Math.round(minutes * 60)
  return `${pad(Math.floor(seconds / 60))}min ${pad(seconds % 60)}sec`
}

export function formatDwellShort(minutes: number | null) {
  if (minutes === null) return '--'
  const total = Math.round(minutes)
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}

export function percentChange(current: number, previous: number) {
  return previous === 0 ? null : Math.round(((current - previous) / previous) * 100)
}

export const initials = (name: string) =>
  name
    .split(' ')
    .filter((word) => !word.endsWith('.'))
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
