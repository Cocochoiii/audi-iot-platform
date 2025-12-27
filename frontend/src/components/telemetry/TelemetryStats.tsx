import { Activity, Zap, Car, Battery } from 'lucide-react'

interface TelemetryStatsProps {
  summary: any
  isLoading: boolean
}

export default function TelemetryStats({ summary, isLoading }: TelemetryStatsProps) {
  if (isLoading) return <div className="grid grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <div key={i} className="card animate-pulse h-24 bg-gray-100" />)}</div>

  const stats = [
    { label: 'Vehicles Online', value: summary?.vehicles_online || 0, icon: Activity },
    { label: 'Moving', value: summary?.vehicles_moving || 0, icon: Car },
    { label: 'Charging', value: summary?.vehicles_charging || 0, icon: Zap },
    { label: 'Avg Battery', value: `${summary?.average_battery_level?.toFixed(1) || 0}%`, icon: Battery },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon }) => (
        <div key={label} className="card flex items-center gap-4">
          <div className="p-3 bg-gray-100 rounded-lg"><Icon size={24} /></div>
          <div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
