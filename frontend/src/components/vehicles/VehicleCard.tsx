import { Battery, Gauge, MapPin } from 'lucide-react'
import type { Vehicle } from '../../types'
import clsx from 'clsx'

interface VehicleCardProps {
  vehicle: Vehicle
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const healthColor = vehicle.healthScore >= 80 ? 'text-green-600' : vehicle.healthScore >= 60 ? 'text-yellow-600' : 'text-red-600'

  return (
    <div className="card hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold">{vehicle.make} {vehicle.model}</h3>
          <p className="text-sm text-gray-500">{vehicle.vin}</p>
        </div>
        <span className={clsx('px-2 py-1 rounded-full text-xs font-medium', vehicle.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800')}>
          {vehicle.status}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Gauge size={16} className={healthColor} />
          <span>{vehicle.healthScore.toFixed(0)}%</span>
        </div>
        <div className="flex items-center gap-2">
          <Battery size={16} className="text-blue-600" />
          <span>{(vehicle.totalMileageKm / 1000).toFixed(0)}k km</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-gray-500" />
          <span>{vehicle.lastLatitude ? 'Online' : 'Offline'}</span>
        </div>
      </div>
    </div>
  )
}
