import { Demographics } from '@/features/dashboard/components/Demographics'
import { KpiRow } from '@/features/dashboard/components/KpiRow'
import { OccupancyChart } from '@/features/dashboard/components/OccupancyChart'
import { PageHeader } from '@/features/layout/PageHeader'

export default function OverviewPage() {
  return (
    <>
      <PageHeader title="Overview" />
      <h2 className="text-lg font-medium">Occupancy</h2>
      <KpiRow />
      <OccupancyChart />
      <h2 className="text-lg font-medium">Demographics</h2>
      <Demographics />
    </>
  )
}
