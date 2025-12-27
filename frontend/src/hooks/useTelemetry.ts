import { useQuery } from '@tanstack/react-query'
import { telemetryApi } from '../services/api'

export function useLatestTelemetry(vehicleId: string) {
  return useQuery({
    queryKey: ['telemetry', 'latest', vehicleId],
    queryFn: () => telemetryApi.getLatest(vehicleId).then((res) => res.data),
    enabled: !!vehicleId,
    refetchInterval: 5000,
  })
}

export function useTelemetryHistory(vehicleId: string, startTime?: string, interval = '5min') {
  return useQuery({
    queryKey: ['telemetry', 'history', vehicleId, startTime, interval],
    queryFn: () => telemetryApi.getHistory(vehicleId, startTime, interval).then((res) => res.data),
    enabled: !!vehicleId,
  })
}

export function useFleetSummary() {
  return useQuery({
    queryKey: ['fleetSummary'],
    queryFn: () => telemetryApi.getFleetSummary().then((res) => res.data),
    refetchInterval: 10000,
  })
}
