import { Calendar } from 'lucide-react'
import { useRef } from 'react'
import { useFilters } from '@/features/filters/context'

export function DateFilter() {
  const { date, today, selectDate } = useFilters()
  const inputRef = useRef<HTMLInputElement>(null)
  const label =
    date === today
      ? 'Today'
      : new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', { dateStyle: 'medium' })

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => inputRef.current?.showPicker()}
        className="flex min-w-40 items-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm"
      >
        <Calendar className="size-4" aria-hidden="true" />
        {label}
      </button>
      <input
        ref={inputRef}
        type="date"
        value={date}
        max={today}
        onChange={(event) => selectDate(event.target.value)}
        tabIndex={-1}
        aria-label="Date"
        className="pointer-events-none absolute inset-0 opacity-0"
      />
    </div>
  )
}
