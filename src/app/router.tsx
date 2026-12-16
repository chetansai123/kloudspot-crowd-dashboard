import { Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import { AppShell, CrowdEntriesPage, LoginPage, OverviewPage } from '@/app/pages'
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <Suspense>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: (
          <Suspense>
            <AppShell />
          </Suspense>
        ),
        children: [
          { path: '/overview', element: <OverviewPage /> },
          { path: '/crowd-entries', element: <CrowdEntriesPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/overview" replace /> },
])
