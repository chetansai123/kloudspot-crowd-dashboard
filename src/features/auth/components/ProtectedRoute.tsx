import { Navigate, Outlet } from 'react-router'
import { useAuthToken } from '@/features/auth/useAuthToken'

export function ProtectedRoute() {
  return useAuthToken() ? <Outlet /> : <Navigate to="/login" replace />
}
