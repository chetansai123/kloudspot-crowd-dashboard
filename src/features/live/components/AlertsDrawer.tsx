import * as Dialog from '@radix-ui/react-dialog'
import { Bell, MapPin, X } from 'lucide-react'
import { useState } from 'react'
import { useFilters } from '@/features/filters/context'
import { useAlerts } from '@/features/live/hooks/useLiveData'
import { formatClock, formatLongDate } from '@/lib/time'
import type { Severity } from '@/types/api'

const severityClass: Record<Severity, string> = {
  high: 'bg-severity-high',
  medium: 'bg-severity-medium',
  low: 'bg-severity-low',
}

const VISIBLE_ALERTS = 50

export function AlertsDrawer() {
  const { site } = useFilters()
  const alerts = useAlerts(site.siteId)
  const [open, setOpen] = useState(false)
  const [seenId, setSeenId] = useState<string>()
  const newestId = alerts[0]?.eventId
  const hasUnread = !open && newestId !== undefined && newestId !== seenId

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    setSeenId(newestId)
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
          className="drawer fixed inset-y-0 right-0 flex w-full max-w-80 flex-col rounded-l-2xl bg-white shadow-xl"
        >
          <div className="flex items-center justify-between p-3">
            <Dialog.Title className="text-base font-semibold">Alerts</Dialog.Title>
            <Dialog.Close aria-label="Close alerts" className="grid size-9 place-content-center">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          {alerts.length === 0 ? (
            <p className="px-4 text-sm text-muted">
              No alerts yet for {site.name}. New entries and exits appear here as they happen.
            </p>
          ) : (
            <ul className="grid content-start gap-3 overflow-y-auto px-3 pb-3">
              {alerts.slice(0, VISIBLE_ALERTS).map((alert, index) => (
                <li
                  key={alert.eventId}
                  className={`rounded-2xl border px-3 py-4 ${
                    index === 0 ? 'border-brand bg-brand-tint' : 'border-line-strong'
                  }`}
                >
                  <p className="flex gap-2 text-sm text-muted">
                    {formatLongDate(alert.ts, site.timezone)}
                    <time className="font-medium text-ink">
                      {formatClock(alert.ts, site.timezone)}
                    </time>
                  </p>
                  <p className="my-1 font-medium">
                    {alert.personName} {alert.direction.includes('exit') ? 'Exited' : 'Entered'}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="size-4 shrink-0" aria-hidden="true" />
                      {alert.zoneName}
                    </p>
                    <span
                      className={`rounded px-2 py-1 text-xs font-medium text-white capitalize ${severityClass[alert.severity]}`}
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
