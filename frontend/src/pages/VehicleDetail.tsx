import { useParams } from 'react-router-dom'
import { useVehicle } from '../hooks/useVehicles'
import { useLatestTelemetry } from '../hooks/useTelemetry'
import VehicleHeader from '../components/vehicles/VehicleHeader'
import TelemetryGauges from '../components/telemetry/TelemetryGauges'
import ComponentHealth from '../components/vehicles/ComponentHealth'
import TelemetryChart from '../components/telemetry/TelemetryChart'

export default function VehicleDetail() {
  const { id } = useParams<{ id: string }>()
  const { data: vehicle, isLoading } = useVehicle(id!)
  const { data: telemetry } = useLatestTelemetry(id!)

  if (isLoading) return <div className="animate-pulse">Loading...</div>
  if (!vehicle) return <div>Vehicle not found</div>

  return (
    <div className="space-y-6">
      <VehicleHeader vehicle={vehicle} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h2 className="text-lg font-semibold mb-4">Real-time Telemetry</h2>
          <TelemetryGauges telemetry={telemetry} />
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Component Health</h2>
          <ComponentHealth vehicleId={vehicle.id} />
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Telemetry History</h2>
        <TelemetryChart vehicleId={vehicle.id} />
      </div>
    </div>
  )
}
