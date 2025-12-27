import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter } from 'lucide-react'
import { useVehicles } from '../hooks/useVehicles'
import VehicleCard from '../components/vehicles/VehicleCard'
import Pagination from '../components/common/Pagination'

export default function Vehicles() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const { data, isLoading } = useVehicles(page, 20)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Vehicles</h1>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Add Vehicle
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by VIN, model..."
            className="input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Filter size={20} />
          Filters
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse h-48 bg-gray-100" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.items.map((vehicle) => (
              <Link key={vehicle.id} to={`/vehicles/${vehicle.id}`}>
                <VehicleCard vehicle={vehicle} />
              </Link>
            ))}
          </div>
          {data && <Pagination page={page} totalPages={data.pages} onPageChange={setPage} />}
        </>
      )}
    </div>
  )
}
