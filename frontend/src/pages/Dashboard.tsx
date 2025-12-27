import { Activity, Car, AlertTriangle, Wrench, TrendingUp, Battery } from 'lucide-react'
import { useVehicleStats } from '../hooks/useVehicles'
import { useAlertStats } from '../hooks/useAlerts'
import { useFleetSummary } from '../hooks/useTelemetry'
import StatsCard from '../components/dashboard/StatsCard'
import FleetHealthChart from '../components/dashboard/FleetHealthChart'
import RecentAlerts from '../components/dashboard/RecentAlerts'
import VehicleMap from '../components/dashboard/VehicleMap'

export default function Dashboard() {
  const { data: vehicleStats } = useVehicleStats()
  const { data: alertStats } = useAlertStats()
  const { data: fleetSummary } = useFleetSummary()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <span className="text-sm text-gray-500">Last updated: just now</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Vehicles"
          value={vehicleStats?.totalVehicles ?? 0}
          icon={Car}
          trend={{ value: 5, isPositive: true }}
        />
        <StatsCard
          title="Active Vehicles"
          value={fleetSummary?.vehicles_online ?? 0}
          icon={Activity}
          subtitle={`${fleetSummary?.vehicles_moving ?? 0} moving`}
        />
        <StatsCard
          title="Active Alerts"
          value={alertStats?.totalActive ?? 0}
          icon={AlertTriangle}
          variant={alertStats?.totalActive > 10 ? 'warning' : 'default'}
        />
        <StatsCard
          title="Avg Battery"
          value={`${fleetSummary?.average_battery_level?.toFixed(1) ?? 0}%`}
          icon={Battery}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Fleet Health Overview</h2>
          <FleetHealthChart />
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Vehicle Locations</h2>
          <VehicleMap />
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Recent Alerts</h2>
        <RecentAlerts />
      </div>
    </div>
  )
}
