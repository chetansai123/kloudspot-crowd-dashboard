import { useState } from 'react'
import { Logo } from '@/components/Logo'
import { LoginForm } from '@/features/auth/components/LoginForm'

const linkClass = 'font-medium text-brand hover:underline'

export function AuthCard() {
  const [showSignUp, setShowSignUp] = useState(false)

  return (
    <div className="w-full max-w-sm justify-self-center overflow-clip rounded-lg bg-white shadow-2xl lg:w-[22.5rem]">
      <div className="brand-surface grid h-27 place-content-center">
        <Logo />
      </div>
      <div
        className={`flex w-[200%] transition-transform duration-300 ${showSignUp ? '-translate-x-1/2' : ''}`}
      >
        <div className="w-1/2" inert={showSignUp}>
          <LoginForm />
          <p className="pb-5 text-center text-sm text-muted">
            Don’t have an account?{' '}
            <button type="button" onClick={() => setShowSignUp(true)} className={linkClass}>
              Sign up
            </button>
          </p>
        </div>
        <div className="flex w-1/2 flex-col gap-3 p-5 text-center" inert={!showSignUp}>
          <h2 className="text-lg font-semibold">Sign up</h2>
          <p className="text-sm text-muted">
            Accounts are created by your organisation’s administrator. Ask them for a login ID and
            password, then log in here.
          </p>
          <button
            type="button"
            onClick={() => setShowSignUp(false)}
            className={`mt-auto text-sm ${linkClass}`}
          >
            Back to login
          </button>
        </div>
      </div>
    </div>
  )
}
