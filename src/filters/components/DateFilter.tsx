import { Calendar } from 'lucide-react'
import { useRef } from 'react'
import { useFilters } from '@/filters/context'
import { formatLongDate, utcMidnight } from '@/lib/time'

export function DateFilter() {
  const { site, date, today, isToday, selectDate } = useFilters()
  const inputRef = useRef<HTMLInputElement>(null)
  const label = isToday ? 'Today' : formatLongDate(utcMidnight(date), 'UTC')

  return (
    <div className="relative" title={`Times in ${site.timezone}`}>
      <button
        type="button"
        onClick={() => inputRef.current?.showPicker?.()}
        className="flex items-center whitespace-nowrap sm:min-w-50 gap-2 rounded-md h-10 border border-line-strong bg-white px-4 text-base"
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
        onClick={(event) => event.currentTarget.showPicker?.()}
        tabIndex={-1}
        aria-label="Date"
        className="absolute inset-0 cursor-pointer opacity-0"
      />
    </div>
  )
}
