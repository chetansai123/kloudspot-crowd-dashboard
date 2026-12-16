import { Card } from '@/components/Card'
import { DataState } from '@/components/DataState'
import { getOccupancy } from '@/features/dashboard/api'
import { trimLeadingEmpty } from '@/features/dashboard/buckets'
import { Legend } from '@/features/dashboard/components/Legend'
import { TimeSeriesChart } from '@/features/dashboard/components/TimeSeriesChart'
import { useDayAnalytics } from '@/features/dashboard/hooks/useDayAnalytics'
import { useFilters } from '@/features/filters/context'
import { useLiveOccupancy } from '@/features/live/hooks/useLiveData'

const series = [{ key: 'avg', name: 'Occupancy', color: 'var(--color-occupancy)' }]

export function OccupancyChart() {
  const { site, isToday } = useFilters()
  const live = useLiveOccupancy(site.siteId)
  const occupancy = useDayAnalytics('occupancy', getOccupancy)

  return (
    <Card
      title="Overall Occupancy"
      legend={<Legend items={[{ ...series[0], label: series[0].name }]} />}
    >
      <DataState
        query={occupancy}
        isEmpty={({ current }) => current.buckets.every((bucket) => bucket.avg === 0)}
        className="h-60"
      >
        {({ current }) => {
          const buckets = trimLeadingEmpty(current.buckets, (bucket) => bucket.avg)
          const livePoint =
            isToday && live && live.ts > (buckets.at(-1)?.utc ?? 0)
              ? { utc: live.ts, avg: live.siteOccupancy }
              : undefined
          const data = livePoint ? [...buckets, livePoint] : buckets
          return (
            <TimeSeriesChart
              data={data}
              series={series}
              timeZone={site.timezone}
              liveAt={livePoint?.utc}
            />
          )
        }}
      </DataState>
    </Card>
  )
}
