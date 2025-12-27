import { Car, Zap, Activity, AlertTriangle } from 'lucide-react'

export default function AnalyticsOverview({ data }: { data?: any }) {
  const items = [
    { label: 'Total Distance', value: `${((data?.total_distance_km || 0) / 1000).toFixed(0)}k km`, icon: Car },
    { label: 'Energy Consumed', value: `${(data?.total_energy_kwh || 0).toFixed(0)} kWh`, icon: Zap },
    { label: 'Avg Efficiency', value: `${(data?.avg_efficiency_km_per_kwh || 0).toFixed(1)} km/kWh`, icon: Activity },
    { label: 'Alerts Generated', value: data?.alerts_generated || 0, icon: AlertTriangle },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map(({ label, value, icon: Icon }) => (
        <div key={label} className="card">
          <div className="flex items-center gap-3">
            <Icon size={20} className="text-gray-500" />
            <div><p className="text-2xl font-bold">{value}</p><p className="text-sm text-gray-500">{label}</p></div>
          </div>
        </div>
      ))}
    </div>
  )
}
