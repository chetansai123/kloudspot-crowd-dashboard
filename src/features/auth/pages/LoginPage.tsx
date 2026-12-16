import { Navigate } from 'react-router'
import { AuthCard } from '@/features/auth/components/AuthCard'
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
      <AuthCard />
    </main>
  )
}
