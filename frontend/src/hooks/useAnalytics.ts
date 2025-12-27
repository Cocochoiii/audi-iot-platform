import { useQuery } from '@tanstack/react-query'
import { analyticsApi } from '../services/api'

export function useFleetAnalytics(period = '24h') {
  return useQuery({
    queryKey: ['analytics', 'fleet', period],
    queryFn: () => analyticsApi.getFleet(period).then((res) => res.data),
  })
}

export function useUsagePatterns() {
  return useQuery({
    queryKey: ['analytics', 'usage'],
    queryFn: () => analyticsApi.getUsagePatterns().then((res) => res.data),
  })
}

export function useCostAnalysis(period = '30d') {
  return useQuery({
    queryKey: ['analytics', 'costs', period],
    queryFn: () => analyticsApi.getCosts(period).then((res) => res.data),
  })
}

export function useAnomalyAnalytics() {
  return useQuery({
    queryKey: ['analytics', 'anomalies'],
    queryFn: () => analyticsApi.getAnomalies().then((res) => res.data),
  })
}
