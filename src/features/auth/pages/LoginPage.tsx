import { Navigate } from 'react-router'
import { Logo } from '@/components/Logo'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { useAuthToken } from '@/features/auth/useAuthToken'

export default function LoginPage() {
  if (useAuthToken()) return <Navigate to="/overview" replace />

  return (
    <main className="brand-surface grid min-h-dvh items-center gap-10 p-6 lg:grid-cols-[1fr_auto] lg:px-[10vw]">
      <h1 className="text-2xl leading-tight font-semibold text-white sm:text-3xl xl:text-4xl">
        Welcome to the
        <br />
        <span className="whitespace-nowrap">Crowd Management System</span>
      </h1>
      <div className="w-full max-w-sm justify-self-center overflow-hidden rounded-xl bg-white shadow-2xl lg:w-80">
        <div className="brand-surface grid h-24 place-content-center">
          <Logo />
        </div>
        <LoginForm />
      </div>
    </main>
  )
}
