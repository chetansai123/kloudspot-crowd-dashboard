import * as Dialog from '@radix-ui/react-dialog'
import { Bell, MapPin, X } from 'lucide-react'
import { useState } from 'react'
import { useFilters } from '@/features/filters/context'
import { useAlerts } from '@/features/live/hooks/useLiveData'
import { formatLongDate, formatTime } from '@/lib/time'
import type { SecurityLevel } from '@/types/api'

const severityClass: Record<SecurityLevel, string> = {
  high: 'bg-severity-high',
  medium: 'bg-severity-medium',
  low: 'bg-severity-low',
}

const VISIBLE_ALERTS = 50

export function AlertsDrawer() {
  const { site } = useFilters()
  const alerts = useAlerts(site.siteId)
  const [seen, setSeen] = useState(() => ({ previous: 0, latest: Date.now() }))
  const [open, setOpen] = useState(false)
  const hasUnread = !open && alerts.length > 0 && alerts[0].ts > seen.latest

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    setSeen(({ previous, latest }) => ({
      previous: nextOpen ? latest : previous,
      latest: Date.now(),
    }))
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger
        aria-label={hasUnread ? 'Alerts, new activity' : 'Alerts'}
        className="relative grid size-11 shrink-0 place-content-center"
      >
        <Bell className="size-5" />
        {hasUnread && <span className="absolute top-2.5 right-3 size-2 rounded-full bg-down" />}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content
          aria-describedby={undefined}
          className="drawer fixed inset-y-0 right-0 flex w-full max-w-72 flex-col bg-white shadow-xl"
        >
          <div className="flex items-center justify-between p-3">
            <Dialog.Title className="font-semibold">Alerts</Dialog.Title>
            <Dialog.Close aria-label="Close alerts" className="grid size-9 place-content-center">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          {alerts.length === 0 ? (
            <p className="p-3 text-sm text-muted">
              No alerts yet for {site.name}. New entries and exits appear here as they happen.
            </p>
          ) : (
            <ul className="grid content-start gap-3 overflow-y-auto px-3 pb-3">
              {alerts.slice(0, VISIBLE_ALERTS).map((alert) => (
                <li
                  key={alert.eventId}
                  className={`rounded-xl border p-3 ${
                    alert.ts > seen.previous ? 'border-brand bg-brand-tint' : 'border-line'
                  }`}
                >
                  <p className="flex gap-2 text-xs text-muted">
                    {formatLongDate(alert.ts, site.timezone)}
                    <time className="font-medium text-ink">
                      {formatTime(alert.ts, site.timezone)}
                    </time>
                  </p>
                  <p className="my-1 font-semibold">
                    {alert.personName} {alert.direction.includes('exit') ? 'Exited' : 'Entered'}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <p className="flex items-center gap-1 text-xs text-muted">
                      <MapPin className="size-3 shrink-0" aria-hidden="true" />
                      {alert.zoneName}
                    </p>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-medium text-white capitalize ${severityClass[alert.severity]}`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
