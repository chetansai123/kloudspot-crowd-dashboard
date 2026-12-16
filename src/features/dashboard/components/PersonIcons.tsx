type Props = { color: string }

const iconClass = 'h-7 w-4 shrink-0'

export function MaleIcon({ color }: Props) {
  return (
    <svg viewBox="0 0 14 26" className={iconClass} fill={color} aria-hidden="true">
      <circle cx="7" cy="3" r="3" />
      <path d="M3 7h8a3 3 0 0 1 3 3v8h-3v8H7.6v-8H6.4v8H3v-8H0v-8a3 3 0 0 1 3-3Z" />
    </svg>
  )
}

export function FemaleIcon({ color }: Props) {
  return (
    <svg viewBox="0 0 14 26" className={iconClass} fill={color} aria-hidden="true">
      <circle cx="7" cy="3" r="3" />
      <path d="M4 7h6a2.5 2.5 0 0 1 2.4 1.900L14 17h-2.6l.9 3H9.800v6H7.600v-6H6.400v6H4.200v-6H1.700l.9-3H0l1.600-8.100A2.5 2.5 0 0 1 4 7Z" />
    </svg>
  )
}
