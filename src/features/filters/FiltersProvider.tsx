import { useQuery } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { DataState } from '@/components/DataState'
import { getSites } from '@/features/filters/api'
import { FiltersContext } from '@/features/filters/context'
import { toDateKey } from '@/lib/time'

const SITE_KEY = 'crowd.siteId'

export function FiltersProvider({ children }: { children: ReactNode }) {
  const sitesQuery = useQuery({ queryKey: ['sites'], queryFn: getSites, staleTime: Infinity })
  const [siteId, setSiteId] = useState(() => sessionStorage.getItem(SITE_KEY))
  const [pickedDate, setPickedDate] = useState<string>()

  function selectSite(nextSiteId: string) {
    sessionStorage.setItem(SITE_KEY, nextSiteId)
    setSiteId(nextSiteId)
  }

  return (
    <DataState
      query={sitesQuery}
      isEmpty={(sites) => sites.length === 0}
      emptyMessage="No sites are assigned to this account."
      className="m-6 h-[80dvh]"
    >
      {(sites) => {
        const site = sites.find((item) => item.siteId === siteId) ?? sites[0]
        const today = toDateKey(site.timezone)
        return (
          <FiltersContext
            value={{
              sites,
              site,
              selectSite,
              today,
              date: pickedDate ?? today,
              selectDate: (date) => setPickedDate(date && date < today ? date : undefined),
            }}
          >
            {children}
          </FiltersContext>
        )
      }}
    </DataState>
  )
}
