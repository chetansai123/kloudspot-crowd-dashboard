import { Card } from '@/components/Card'
import { DataState } from '@/components/DataState'
import { trimLeadingEmpty } from '@/features/dashboard/buckets'
import { DemographicsDonut } from '@/features/dashboard/components/DemographicsDonut'
import { Legend } from '@/features/dashboard/components/Legend'
import { TimeSeriesChart } from '@/features/dashboard/components/TimeSeriesChart'
import { useDemographics } from '@/features/dashboard/hooks/useDayAnalytics'
import { useFilters } from '@/filters/context'
import type { DemographicsResponse } from '@/types/api'

const series = [
  { key: 'male' as const, name: 'Male', color: 'var(--color-male)' },
  { key: 'female' as const, name: 'Female', color: 'var(--color-female)' },
]

const isEmpty = ({ buckets }: DemographicsResponse) =>
  buckets.every((bucket) => bucket.male + bucket.female === 0)

export function Demographics() {
  const { site } = useFilters()
  const demographics = useDemographics()

  return (
    <div className="grid gap-3 lg:grid-cols-[20.5rem_1fr]">
      <Card title="Chart of Demographics">
        <DataState query={demographics} isEmpty={isEmpty} className="h-60">
          {({ buckets }) => <DemographicsDonut buckets={buckets} />}
        </DataState>
      </Card>
      <Card
        title="Demographics Analysis"
        className="min-w-0"
        legend={<Legend items={series.map(({ name, color }) => ({ label: name, color }))} />}
      >
        <DataState query={demographics} isEmpty={isEmpty} className="h-60">
          {({ buckets }) => (
            <TimeSeriesChart
              data={trimLeadingEmpty(buckets, (bucket) => bucket.male + bucket.female)}
              series={series}
              timeZone={site.timezone}
            />
          )}
        </DataState>
      </Card>
    </div>
  )
}
