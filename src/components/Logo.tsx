export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-lg font-semibold text-white">
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
        <path d="M12 2a9 9 0 0 0-9 9v11l5.5-3.2A9 9 0 1 0 12 2Z" fill="currentColor" />
        <path
          d="M9 7.5a7 7 0 0 1 7 7M9 11.5a3 3 0 0 1 3 3"
          fill="none"
          stroke="#14494a"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className={compact ? 'sr-only' : ''}>kloudspot</span>
    </span>
  )
}
