import * as Dialog from '@radix-ui/react-dialog'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Sidebar } from '@/app/layout/Sidebar'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Open navigation" className="lg:hidden">
        <Menu className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 w-60">
          <Dialog.Title className="sr-only">Navigation</Dialog.Title>
          <Sidebar collapsed={false} onToggle={close} onNavigate={close} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
