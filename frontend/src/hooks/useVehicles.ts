import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { vehicleApi } from '../services/api'
import type { Vehicle } from '../types'

export function useVehicles(page = 1, pageSize = 20) {
  return useQuery({
    queryKey: ['vehicles', page, pageSize],
    queryFn: () => vehicleApi.list(page, pageSize).then((res) => res.data),
  })
}

export function useVehicle(id: string) {
  return useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleApi.get(id).then((res) => res.data),
    enabled: !!id,
  })
}

export function useVehicleStats() {
  return useQuery({
    queryKey: ['vehicleStats'],
    queryFn: () => vehicleApi.getStats().then((res) => res.data),
  })
}

export function useCreateVehicle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Vehicle>) => vehicleApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vehicles'] }),
  })
}

export function useUpdateVehicle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Vehicle> }) => vehicleApi.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vehicles'] }),
  })
}
