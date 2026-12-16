import { House, Menu, Power, SquareArrowOutDownRight } from 'lucide-react'
import { NavLink } from 'react-router'
import { Logo } from '@/components/Logo'
import { authToken } from '@/lib/auth-token'

const links = [
  { to: '/overview', label: 'Overview', icon: House },
  { to: '/crowd-entries', label: 'Crowd Entries', icon: SquareArrowOutDownRight },
]

type Props = { collapsed: boolean; onToggle: () => void; onNavigate?: () => void }

export function Sidebar({ collapsed, onToggle, onNavigate }: Props) {
  const itemClass = `flex w-full h-[50px] items-center gap-4 rounded border-l-4 px-3 text-base text-white ${
    collapsed ? 'justify-center' : ''
  }`

  return (
    <div className="brand-surface flex h-full flex-col gap-4 p-3">
      <div className="flex h-12 items-center justify-between px-1">
        {!collapsed && <Logo />}
        <button
          type="button"
          onClick={onToggle}
          aria-label="Toggle navigation"
          aria-expanded={!collapsed}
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
              `${itemClass} ${isActive ? 'border-white bg-white/30' : 'border-transparent hover:bg-white/10'}`
            }
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={authToken.clear}
        aria-label="Logout"
        className={`${itemClass} mt-auto border-transparent hover:bg-white/10`}
      >
        <Power className="size-5 shrink-0" aria-hidden="true" />
        {!collapsed && 'Logout'}
      </button>
    </div>
  )
}
