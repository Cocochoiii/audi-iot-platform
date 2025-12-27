import { Calendar, DollarSign, Wrench } from 'lucide-react'
import type { MaintenanceRecord } from '../../types'
import clsx from 'clsx'

const typeColors: Record<string, string> = {
  preventive: 'bg-blue-100 text-blue-800',
  corrective: 'bg-orange-100 text-orange-800',
  predictive: 'bg-purple-100 text-purple-800',
  emergency: 'bg-red-100 text-red-800',
}

interface MaintenanceListProps {
  records: MaintenanceRecord[]
  isLoading: boolean
}

export default function MaintenanceList({ records, isLoading }: MaintenanceListProps) {
  if (isLoading) return <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="animate-pulse h-16 bg-gray-100 rounded-lg" />)}</div>

  return (
    <div className="space-y-3">
      {records.map((record) => (
        <div key={record.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-4">
            <Wrench className="text-gray-400" size={20} />
            <div>
              <h4 className="font-medium">{record.title}</h4>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(record.scheduledDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <span className={clsx('px-2 py-1 rounded-full text-xs font-medium', typeColors[record.maintenanceType])}>
            {record.maintenanceType}
          </span>
        </div>
      ))}
    </div>
  )
}
