import { Demographics } from '@/features/dashboard/components/Demographics'
import { KpiRow } from '@/features/dashboard/components/KpiRow'
import { OccupancyChart } from '@/features/dashboard/components/OccupancyChart'
import { PageHeader } from '@/features/filters/components/PageHeader'

export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <h2 className="font-semibold">Occupancy</h2>
      <KpiRow />
      <OccupancyChart />
      <h2 className="font-semibold">Demographics</h2>
      <Demographics />
    </>
  )
}
