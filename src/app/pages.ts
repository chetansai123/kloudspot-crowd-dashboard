import { lazy } from 'react'

export const AppShell = lazy(() => import('@/features/layout/AppShell'))
export const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'))
export const OverviewPage = lazy(() => import('@/features/dashboard/pages/OverviewPage'))
export const CrowdEntriesPage = lazy(() => import('@/features/entries/pages/CrowdEntriesPage'))
