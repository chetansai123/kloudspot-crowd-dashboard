import { Card } from '@/components/Card'
import { DataState } from '@/components/DataState'
import { useFilters } from '@/filters/context'
import { getDwell, getFootfall, getOccupancy } from '@/features/dashboard/api'
import { averageOccupancy, freshLive, latestOccupancy } from '@/features/dashboard/buckets'
import { Kpi } from '@/features/dashboard/components/Kpi'
import { useDayAnalytics } from '@/features/dashboard/hooks/useDayAnalytics'
import { useLiveOccupancy } from '@/hooks/useLiveData'
import { formatCount, formatDwellLong } from '@/lib/format'

export function KpiRow() {
  const { site, isToday } = useFilters()
  const live = useLiveOccupancy(site.siteId)
  const occupancy = useDayAnalytics('occupancy', getOccupancy)
  const footfall = useDayAnalytics('footfall', getFootfall)
  const dwell = useDayAnalytics('dwell', getDwell)

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Card className="grid gap-4 sm:grid-cols-2 sm:divide-x sm:divide-line md:col-span-2">
        <DataState query={occupancy}>
          {({ current, previous }) => (
            <Kpi
              label={isToday ? 'Live Occupancy' : 'Avg Occupancy'}
              current={
                isToday
                  ? (freshLive(live, current.buckets)?.siteOccupancy ??
                    latestOccupancy(current.buckets))
                  : averageOccupancy(current.buckets)
              }
              previous={
                isToday ? latestOccupancy(previous.buckets) : averageOccupancy(previous.buckets)
              }
              format={formatCount}
            />
          )}
        </DataState>
        <div className="sm:pl-6">
          <DataState query={footfall}>
            {({ current, previous }) => (
              <Kpi
                label={isToday ? 'Today’s Footfall' : 'Footfall'}
                current={current.footfall}
                previous={previous.footfall}
                format={formatCount}
              />
            )}
          </DataState>
        </div>
      </Card>
      <Card>
        <DataState query={dwell}>
          {({ current, previous }) => (
            <Kpi
              label="Avg Dwell Time"
              current={current.avgDwellMinutes}
              previous={previous.avgDwellMinutes}
              format={formatDwellLong}
            />
          )}
        </DataState>
      </Card>
    </div>
  )
}
