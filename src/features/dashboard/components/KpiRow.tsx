import { Card } from '@/components/Card'
import { DataState } from '@/components/DataState'
import { getDwell, getFootfall, getOccupancy } from '@/features/dashboard/api'
import { averageOccupancy } from '@/features/dashboard/buckets'
import { Kpi } from '@/features/dashboard/components/Kpi'
import { useDayAnalytics } from '@/features/dashboard/hooks/useDayAnalytics'
import { useFilters } from '@/features/filters/context'
import { useLiveOccupancy } from '@/features/live/hooks/useLiveData'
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
          {({ current, previous }) => {
            const value = isToday
              ? (live?.siteOccupancy ?? current.buckets.at(-1)?.avg ?? 0)
              : averageOccupancy(current.buckets)
            return (
              <Kpi
                label={isToday ? 'Live Occupancy' : 'Avg Occupancy'}
                value={formatCount(value)}
                current={value}
                previous={
                  isToday ? (previous.buckets.at(-1)?.avg ?? 0) : averageOccupancy(previous.buckets)
                }
                isToday={isToday}
              />
            )
          }}
        </DataState>
        <div className="sm:pl-6">
          <DataState query={footfall}>
            {({ current, previous }) => (
              <Kpi
                label={isToday ? 'Today’s Footfall' : 'Footfall'}
                value={formatCount(current.footfall)}
                current={current.footfall}
                previous={previous.footfall}
                isToday={isToday}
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
              value={formatDwellLong(current.avgDwellMinutes)}
              current={current.avgDwellMinutes}
              previous={previous.avgDwellMinutes}
              isToday={isToday}
            />
          )}
        </DataState>
      </Card>
    </div>
  )
}
