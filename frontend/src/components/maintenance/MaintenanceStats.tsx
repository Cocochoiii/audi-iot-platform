import { Calendar, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react'

export default function MaintenanceStats({ stats }: { stats?: any }) {
  const items = [
    { label: 'Scheduled', value: stats?.total_scheduled || 0, icon: Calendar, color: 'text-blue-600' },
    { label: 'Overdue', value: stats?.total_overdue || 0, icon: AlertTriangle, color: 'text-red-600' },
    { label: 'Completed', value: stats?.total_completed_this_month || 0, icon: CheckCircle, color: 'text-green-600' },
    { label: 'Accuracy', value: `${((stats?.avg_prediction_accuracy || 0) * 100).toFixed(0)}%`, icon: TrendingUp, color: 'text-purple-600' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="card flex items-center gap-4">
          <Icon className={color} size={24} />
          <div><p className="text-2xl font-bold">{value}</p><p className="text-sm text-gray-500">{label}</p></div>
        </div>
      ))}
    </div>
  )
}
