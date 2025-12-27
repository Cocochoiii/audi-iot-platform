import { LucideIcon } from 'lucide-react'
import clsx from 'clsx'

interface StatsCardProps {
  title: string
  value: number | string
  icon: LucideIcon
  trend?: { value: number; isPositive: boolean }
  subtitle?: string
  variant?: 'default' | 'warning' | 'success'
}

export default function StatsCard({ title, value, icon: Icon, trend, subtitle, variant = 'default' }: StatsCardProps) {
  return (
    <div className={clsx('card', variant === 'warning' && 'border-l-4 border-l-yellow-500')}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
          {trend && (
            <p className={clsx('text-sm mt-1', trend.isPositive ? 'text-green-600' : 'text-red-600')}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}%
            </p>
          )}
        </div>
        <div className="p-3 bg-gray-100 rounded-lg">
          <Icon size={24} className="text-gray-600" />
        </div>
      </div>
    </div>
  )
}
