import { useState } from 'react'
import { useAlerts, useAlertStats } from '../hooks/useAlerts'
import AlertList from '../components/alerts/AlertList'
import AlertStats from '../components/alerts/AlertStats'
import AlertFilters from '../components/alerts/AlertFilters'

export default function Alerts() {
  const [page, setPage] = useState(1)
  const [severity, setSeverity] = useState<string>()
  const { data: alerts, isLoading } = useAlerts(page, 20, severity)
  const { data: stats } = useAlertStats()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Alerts</h1>

      <AlertStats stats={stats} />

      <div className="card">
        <AlertFilters severity={severity} onSeverityChange={setSeverity} />
        <AlertList alerts={alerts?.items ?? []} isLoading={isLoading} />
      </div>
    </div>
  )
}
