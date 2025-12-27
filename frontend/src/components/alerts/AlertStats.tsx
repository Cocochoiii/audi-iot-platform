import { AlertTriangle, Clock } from 'lucide-react'

interface AlertStatsProps {
  stats?: any
}

export default function AlertStats({ stats }: AlertStatsProps) {
  const items = [
    { label: 'Active Alerts', value: stats?.total_active || 0, icon: AlertTriangle, color: 'text-yellow-600' },
    { label: 'Critical', value: stats?.by_severity?.critical || 0, icon: AlertTriangle, color: 'text-red-600' },
    { label: 'High', value: stats?.by_severity?.high || 0, icon: AlertTriangle, color: 'text-orange-600' },
    { label: 'Avg Resolution', value: `${stats?.avg_resolution_time_hours?.toFixed(1) || 0}h`, icon: Clock, color: 'text-blue-600' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="card flex items-center gap-4">
          <Icon className={color} size={24} />
          <div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-gray-500">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
