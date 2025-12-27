import { useState } from 'react'
import { useFleetSummary } from '../hooks/useTelemetry'
import FleetTelemetryMap from '../components/telemetry/FleetTelemetryMap'
import TelemetryStats from '../components/telemetry/TelemetryStats'

export default function Telemetry() {
  const { data: summary, isLoading } = useFleetSummary()
  const [selectedMetric, setSelectedMetric] = useState('battery')

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Fleet Telemetry</h1>

      <TelemetryStats summary={summary} isLoading={isLoading} />

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Live Fleet View</h2>
          <select
            className="input w-auto"
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
          >
            <option value="battery">Battery Level</option>
            <option value="speed">Speed</option>
            <option value="temperature">Temperature</option>
          </select>
        </div>
        <FleetTelemetryMap metric={selectedMetric} />
      </div>
    </div>
  )
}
