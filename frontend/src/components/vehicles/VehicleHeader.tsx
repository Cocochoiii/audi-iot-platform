import { ArrowLeft, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Vehicle } from '../../types'

interface VehicleHeaderProps {
  vehicle: Vehicle
}

export default function VehicleHeader({ vehicle }: VehicleHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link to="/vehicles" className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">{vehicle.make} {vehicle.model} {vehicle.year}</h1>
          <p className="text-gray-500">VIN: {vehicle.vin}</p>
        </div>
      </div>
      <button className="btn-secondary flex items-center gap-2">
        <Settings size={20} />
        Settings
      </button>
    </div>
  )
}
