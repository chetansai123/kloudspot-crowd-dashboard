import * as Dialog from '@radix-ui/react-dialog'
import { Bell, X } from 'lucide-react'
import { useState } from 'react'
import { AlertItem } from '@/features/live/components/AlertItem'
import { useFilters } from '@/filters/context'
import { useAlerts } from '@/hooks/useLiveData'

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
            <Dialog.Title className="text-base font-semibold">
              Alerts <span className="text-sm font-normal text-muted">{site.name}</span>
            </Dialog.Title>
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
                <AlertItem
                  key={alert.eventId}
                  alert={alert}
                  timeZone={site.timezone}
                  isNewest={index === 0}
                />
              ))}
            </ul>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
