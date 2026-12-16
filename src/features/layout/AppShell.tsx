import * as Dialog from '@radix-ui/react-dialog'
import { Menu, UserRound } from 'lucide-react'
import { Suspense, useState } from 'react'
import { Outlet } from 'react-router'
import { SiteSelect } from '@/features/filters/components/SiteSelect'
import { FiltersProvider } from '@/features/filters/FiltersProvider'
import { Sidebar } from '@/features/layout/Sidebar'
import { AlertsDrawer } from '@/features/live/components/AlertsDrawer'
import { useLiveConnection } from '@/features/live/hooks/useLiveConnection'
import { useLiveStatus } from '@/features/live/hooks/useLiveData'

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useLiveConnection()
  const liveStatus = useLiveStatus()

  return (
    <FiltersProvider>
      <div className="flex min-h-dvh">
        <aside
          className={`sticky top-0 hidden h-dvh shrink-0 lg:block ${collapsed ? 'w-16' : 'w-52'}`}
        >
          <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} />
        </aside>
        <div className="min-w-0 flex-1">
          <header className="flex h-14 items-center gap-3 border-b border-line bg-white px-3 sm:px-5">
            <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
              <Dialog.Trigger aria-label="Open navigation" className="lg:hidden">
                <Menu className="size-5" />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/40" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="fixed inset-y-0 left-0 w-60"
                >
                  <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                  <Sidebar
                    collapsed={false}
                    onToggle={() => setMobileOpen(false)}
                    onNavigate={() => setMobileOpen(false)}
                  />
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
            <p className="hidden border-r border-line pr-5 text-lg font-medium sm:block">
              Crowd Solutions
            </p>
            <SiteSelect />
            <div className="ml-auto flex items-center gap-2">
              <AlertsDrawer />
              <span
                aria-hidden="true"
                className="grid size-8 place-content-center rounded-full bg-brand-tint text-brand-dark"
              >
                <UserRound className="size-4" />
              </span>
            </div>
          </header>
          {liveStatus === 'offline' && (
            <p role="status" className="bg-white px-5 py-1.5 text-xs text-down">
              Live updates are disconnected. Reconnecting…
            </p>
          )}
          <main className="grid gap-4 p-3 sm:p-5">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-line/70" />}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>
    </FiltersProvider>
  )
}
