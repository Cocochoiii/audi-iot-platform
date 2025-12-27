import { useState } from 'react'
import { useMaintenance, useMaintenanceStats, useMaintenancePredictions } from '../hooks/useMaintenance'
import MaintenanceList from '../components/maintenance/MaintenanceList'
import MaintenanceStats from '../components/maintenance/MaintenanceStats'
import PredictionsList from '../components/maintenance/PredictionsList'

export default function Maintenance() {
  const [page, setPage] = useState(1)
  const { data: records, isLoading } = useMaintenance(page)
  const { data: stats } = useMaintenanceStats()
  const { data: predictions } = useMaintenancePredictions()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Maintenance</h1>

      <MaintenanceStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h2 className="text-lg font-semibold mb-4">Scheduled Maintenance</h2>
          <MaintenanceList records={records?.items ?? []} isLoading={isLoading} />
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">ML Predictions</h2>
          <PredictionsList predictions={predictions?.predictions ?? []} />
        </div>
      </div>
    </div>
  )
}
