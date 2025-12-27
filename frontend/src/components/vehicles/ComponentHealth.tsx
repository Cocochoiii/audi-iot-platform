import { useQuery } from '@tanstack/react-query'
import { vehicleApi } from '../../services/api'
import clsx from 'clsx'

interface ComponentHealthProps {
  vehicleId: string
}

export default function ComponentHealth({ vehicleId }: ComponentHealthProps) {
  const { data } = useQuery({
    queryKey: ['vehicleComponents', vehicleId],
    queryFn: () => vehicleApi.getComponents(vehicleId).then((res) => res.data),
  })

  return (
    <div className="space-y-3">
      {data?.components?.map((component: any) => (
        <div key={component.name} className="flex items-center justify-between">
          <span className="text-sm">{component.name}</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={clsx('h-full rounded-full', component.health_score >= 80 ? 'bg-green-500' : component.health_score >= 60 ? 'bg-yellow-500' : 'bg-red-500')}
                style={{ width: `${component.health_score}%` }}
              />
            </div>
            <span className="text-sm font-medium w-12 text-right">{component.health_score.toFixed(0)}%</span>
          </div>
        </div>
      ))}
    </div>
  )
}
