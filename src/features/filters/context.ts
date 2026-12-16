import { createContext, useContext } from 'react'
import type { Site } from '@/types/api'

export type Filters = {
  sites: Site[]
  site: Site
  selectSite: (siteId: string) => void
  date: string
  today: string
  isToday: boolean
  selectDate: (date: string) => void
}

export const FiltersContext = createContext<Filters | null>(null)

export function useFilters() {
  const filters = useContext(FiltersContext)
  if (!filters) throw new Error('useFilters must be used inside FiltersProvider')
  return filters
}
