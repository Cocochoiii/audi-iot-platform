import { useState } from 'react'
import { useFleetAnalytics, useCostAnalysis, useAnomalyAnalytics } from '../hooks/useAnalytics'
import AnalyticsOverview from '../components/analytics/AnalyticsOverview'
import CostBreakdown from '../components/analytics/CostBreakdown'
import AnomalyChart from '../components/analytics/AnomalyChart'
import EfficiencyChart from '../components/analytics/EfficiencyChart'

export default function Analytics() {
  const [period, setPeriod] = useState('24h')
  const { data: fleet } = useFleetAnalytics(period)
  const { data: costs } = useCostAnalysis('30d')
  const { data: anomalies } = useAnomalyAnalytics()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <select className="input w-auto" value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="1h">Last Hour</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
      </div>

      <AnalyticsOverview data={fleet} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Cost Breakdown</h2>
          <CostBreakdown data={costs} />
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Anomaly Detection</h2>
          <AnomalyChart data={anomalies} />
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Energy Efficiency Trends</h2>
        <EfficiencyChart />
      </div>
    </div>
  )
}
