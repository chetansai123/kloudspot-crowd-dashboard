import { useQuery } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { DataState } from '@/components/DataState'
import { getSites } from '@/features/filters/api'
import { FiltersContext } from '@/features/filters/context'
import { authToken } from '@/lib/auth-token'
import { useToday } from '@/lib/useToday'
import type { Site } from '@/types/api'

const SITE_KEY = 'crowd.siteId'

export function FiltersProvider({ children }: { children: ReactNode }) {
  const sitesQuery = useQuery({ queryKey: ['sites'], queryFn: getSites, staleTime: Infinity })

  if (!sitesQuery.data?.length) {
    return (
      <div className="grid min-h-dvh place-content-center justify-items-center gap-4 p-6">
        <DataState
          query={sitesQuery}
          isEmpty={(sites) => sites.length === 0}
          emptyMessage="No sites are assigned to this account."
          className="h-24 w-72"
        >
          {() => null}
        </DataState>
        <button type="button" onClick={authToken.clear} className="text-sm text-muted underline">
          Logout
        </button>
      </div>
    )
  }

  return <SiteFilters sites={sitesQuery.data}>{children}</SiteFilters>
}

function SiteFilters({ sites, children }: { sites: Site[]; children: ReactNode }) {
  const [siteId, setSiteId] = useState(() => sessionStorage.getItem(SITE_KEY))
  const [pickedDate, setPickedDate] = useState<string>()
  const site = sites.find((item) => item.siteId === siteId) ?? sites[0]
  const today = useToday(site.timezone)
  const date = pickedDate && pickedDate < today ? pickedDate : today

  function selectSite(nextSiteId: string) {
    sessionStorage.setItem(SITE_KEY, nextSiteId)
    setSiteId(nextSiteId)
  }

  return (
    <FiltersContext
      value={{
        sites,
        site,
        selectSite,
        date,
        today,
        isToday: date === today,
        selectDate: (next) => setPickedDate(next < today ? next : undefined),
      }}
    >
      {children}
    </FiltersContext>
  )
}
