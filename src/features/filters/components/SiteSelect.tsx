import { ChevronDown, MapPin } from 'lucide-react'
import { useFilters } from '@/features/filters/context'

export function SiteSelect() {
  const { sites, site, selectSite } = useFilters()

  return (
    <label className="relative flex min-w-0 items-center">
      <span className="sr-only">Site</span>
      <MapPin className="pointer-events-none absolute left-2.5 size-4" aria-hidden="true" />
      <select
        value={site.siteId}
        onChange={(event) => selectSite(event.target.value)}
        className="w-full max-w-64 appearance-none truncate rounded-md border border-line-strong bg-white py-2 pr-8 pl-8 text-base"
      >
        {sites.map(({ siteId, name }) => (
          <option key={siteId} value={siteId}>
            {name}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 size-4" aria-hidden="true" />
    </label>
  )
}
