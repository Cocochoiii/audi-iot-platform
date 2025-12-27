import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { alertApi } from '../services/api'

export function useAlerts(page = 1, pageSize = 20, severity?: string) {
  return useQuery({
    queryKey: ['alerts', page, pageSize, severity],
    queryFn: () => alertApi.list(page, pageSize, severity).then((res) => res.data),
  })
}

export function useAlertStats() {
  return useQuery({
    queryKey: ['alertStats'],
    queryFn: () => alertApi.getStats().then((res) => res.data),
  })
}

export function useAcknowledgeAlert() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => alertApi.acknowledge(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['alerts'] }),
  })
}

export function useResolveAlert() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) => alertApi.resolve(id, notes),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['alerts'] }),
  })
}
