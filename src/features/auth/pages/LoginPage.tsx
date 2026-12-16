import { Navigate } from 'react-router'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { useAuthToken } from '@/features/auth/hooks/useAuthToken'

export default function LoginPage() {
  const token = useAuthToken()
  if (token) return <Navigate to="/overview" replace />

  return (
    <main className="login-surface grid min-h-dvh items-center gap-10 p-6 lg:grid-cols-[1fr_auto] lg:px-[11.5vw]">
      <h1 className="text-2xl leading-tight font-semibold tracking-[0.02em] text-white sm:text-[2rem] sm:leading-10">
        Welcome to the <br />
        <span className="sm:whitespace-nowrap">Crowd Management System</span>
      </h1>
      <AuthCard />
    </main>
  )
}
