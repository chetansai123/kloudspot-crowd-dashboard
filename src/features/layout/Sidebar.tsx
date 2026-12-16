import { useQueryClient } from '@tanstack/react-query'
import { House, Menu, Power, SquareArrowOutDownRight } from 'lucide-react'
import { NavLink } from 'react-router'
import { Logo } from '@/components/Logo'
import { liveStore } from '@/features/live/store'
import { authToken } from '@/lib/auth-token'

const links = [
  { to: '/overview', label: 'Overview', icon: House },
  { to: '/crowd-entries', label: 'Crowd Entries', icon: SquareArrowOutDownRight },
]

type Props = { collapsed: boolean; onToggle: () => void; onNavigate?: () => void }

export function Sidebar({ collapsed, onToggle, onNavigate }: Props) {
  const queryClient = useQueryClient()
  const itemClass = `flex w-full items-center gap-4 rounded-md border-l-4 px-3 py-2.5 text-sm text-white ${
    collapsed ? 'justify-center' : ''
  }`

  function logout() {
    authToken.clear()
    queryClient.clear()
    liveStore.reset()
  }

  return (
    <div className="brand-surface flex h-full flex-col gap-4 p-2">
      <div className="flex h-12 items-center justify-between px-1">
        {!collapsed && <Logo />}
        <button
          type="button"
          onClick={onToggle}
          aria-label="Toggle navigation"
          className="mx-auto mr-0 grid size-9 place-content-center text-white"
        >
          <Menu className="size-5" />
        </button>
      </div>
      <nav className="grid gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            aria-label={label}
            className={({ isActive }) =>
              `${itemClass} ${isActive ? 'border-white bg-white/20' : 'border-transparent hover:bg-white/10'}`
            }
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={logout}
        aria-label="Logout"
        className={`${itemClass} mt-auto border-transparent hover:bg-white/10`}
      >
        <Power className="size-5 shrink-0" aria-hidden="true" />
        {!collapsed && 'Logout'}
      </button>
    </div>
  )
}
