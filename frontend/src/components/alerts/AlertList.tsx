import { AlertTriangle, Check, Clock } from 'lucide-react'
import type { Alert } from '../../types'
import clsx from 'clsx'

const severityColors: Record<string, string> = {
  critical: 'bg-red-100 text-red-800 border-red-200',
  high: 'bg-orange-100 text-orange-800 border-orange-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  low: 'bg-blue-100 text-blue-800 border-blue-200',
  info: 'bg-gray-100 text-gray-800 border-gray-200',
}

interface AlertListProps {
  alerts: Alert[]
  isLoading: boolean
}

export default function AlertList({ alerts, isLoading }: AlertListProps) {
  if (isLoading) return <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="animate-pulse h-20 bg-gray-100 rounded-lg" />)}</div>

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div key={alert.id} className={clsx('p-4 rounded-lg border', severityColors[alert.severity])}>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <AlertTriangle size={20} className="mt-1" />
              <div>
                <h4 className="font-medium">{alert.title}</h4>
                <p className="text-sm opacity-80">{alert.message}</p>
                <p className="text-xs opacity-60 mt-1">{new Date(alert.createdAt).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
