import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { maintenanceApi } from '../services/api'
import type { MaintenanceRecord } from '../types'

export function useMaintenance(page = 1, pageSize = 20, status?: string) {
  return useQuery({
    queryKey: ['maintenance', page, pageSize, status],
    queryFn: () => maintenanceApi.list(page, pageSize, status).then((res) => res.data),
  })
}

export function useMaintenanceStats() {
  return useQuery({
    queryKey: ['maintenanceStats'],
    queryFn: () => maintenanceApi.getStats().then((res) => res.data),
  })
}

export function useMaintenancePredictions() {
  return useQuery({
    queryKey: ['maintenancePredictions'],
    queryFn: () => maintenanceApi.getPredictions().then((res) => res.data),
  })
}

export function useCreateMaintenance() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<MaintenanceRecord>) => maintenanceApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['maintenance'] }),
  })
}
