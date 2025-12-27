import { AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { useAlerts } from '../../hooks/useAlerts'
import clsx from 'clsx'

const severityColors = {
  critical: 'bg-red-100 text-red-800',
  high: 'bg-orange-100 text-orange-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-blue-100 text-blue-800',
  info: 'bg-gray-100 text-gray-800',
}

export default function RecentAlerts() {
  const { data, isLoading } = useAlerts(1, 5)

  if (isLoading) return <div className="animate-pulse h-48 bg-gray-100 rounded-lg" />

  return (
    <div className="space-y-3">
      {data?.items.map((alert) => (
        <div key={alert.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-yellow-500" size={20} />
            <div>
              <p className="font-medium">{alert.title}</p>
              <p className="text-sm text-gray-500">{alert.message}</p>
            </div>
          </div>
          <span className={clsx('px-2 py-1 rounded-full text-xs font-medium', severityColors[alert.severity])}>
            {alert.severity}
          </span>
        </div>
      ))}
    </div>
  )
}
