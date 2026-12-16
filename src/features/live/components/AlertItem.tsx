import { MapPin } from 'lucide-react'
import { formatClock, formatLongDate } from '@/lib/time'
import type { AlertEvent, Severity } from '@/types/api'

const severityClass: Record<Severity, string> = {
  high: 'bg-severity-high',
  medium: 'bg-severity-medium',
  low: 'bg-severity-low',
}

type Props = { alert: AlertEvent; timeZone: string; isNewest: boolean }

export function AlertItem({ alert, timeZone, isNewest }: Props) {
  return (
    <li
      className={`rounded-2xl border px-3 py-4 ${isNewest ? 'border-brand bg-brand-tint' : 'border-line-strong'}`}
    >
      <p className="flex gap-2 text-sm text-muted">
        {formatLongDate(alert.ts, timeZone)}
        <time className="font-medium text-ink">{formatClock(alert.ts, timeZone)}</time>
      </p>
      <p className="my-1 font-medium">
        {alert.personName} {alert.direction === 'entry' ? 'Entered' : 'Exited'}
      </p>
      <div className="flex items-end justify-between gap-2">
        <p className="flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          {alert.zoneName}, {alert.siteName}
        </p>
        <span
          className={`rounded px-2 py-1 text-xs font-medium text-white capitalize ${severityClass[alert.severity]}`}
        >
          {alert.severity}
        </span>
      </div>
    </li>
  )
}
