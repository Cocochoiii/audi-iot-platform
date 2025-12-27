import axios from 'axios'
import type { Vehicle, Alert, MaintenanceRecord, TelemetryPoint, FleetStats, PaginatedResponse } from '../types'

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth-storage')
  if (token) {
    const parsed = JSON.parse(token)
    if (parsed?.state?.token) {
      config.headers.Authorization = `Bearer ${parsed.state.token}`
    }
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth-storage')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Vehicle API
export const vehicleApi = {
  list: (page = 1, pageSize = 20) => api.get<PaginatedResponse<Vehicle>>('/vehicles', { params: { page, page_size: pageSize } }),
  get: (id: string) => api.get<Vehicle>(`/vehicles/${id}`),
  create: (data: Partial<Vehicle>) => api.post<Vehicle>('/vehicles', data),
  update: (id: string, data: Partial<Vehicle>) => api.patch<Vehicle>(`/vehicles/${id}`, data),
  delete: (id: string) => api.delete(`/vehicles/${id}`),
  getStats: () => api.get<FleetStats>('/vehicles/stats'),
  getComponents: (id: string) => api.get(`/vehicles/${id}/components`),
}

// Telemetry API
export const telemetryApi = {
  getLatest: (vehicleId: string) => api.get<TelemetryPoint>(`/telemetry/vehicles/${vehicleId}/latest`),
  getHistory: (vehicleId: string, startTime?: string, interval = '5min') => 
    api.get(`/telemetry/vehicles/${vehicleId}/history`, { params: { start_time: startTime, interval } }),
  getFleetSummary: () => api.get('/telemetry/fleet/summary'),
}

// Alert API
export const alertApi = {
  list: (page = 1, pageSize = 20, severity?: string) => 
    api.get<PaginatedResponse<Alert>>('/alerts', { params: { page, page_size: pageSize, severity } }),
  get: (id: string) => api.get<Alert>(`/alerts/${id}`),
  acknowledge: (id: string) => api.post(`/alerts/${id}/acknowledge`),
  resolve: (id: string, notes?: string) => api.post(`/alerts/${id}/resolve`, { resolution_notes: notes }),
  getStats: () => api.get('/alerts/stats'),
}

// Maintenance API
export const maintenanceApi = {
  list: (page = 1, pageSize = 20, status?: string) =>
    api.get<PaginatedResponse<MaintenanceRecord>>('/maintenance', { params: { page, page_size: pageSize, status } }),
  get: (id: string) => api.get<MaintenanceRecord>(`/maintenance/${id}`),
  create: (data: Partial<MaintenanceRecord>) => api.post<MaintenanceRecord>('/maintenance', data),
  complete: (id: string, actualCost?: number) => api.post(`/maintenance/${id}/complete`, { actual_cost: actualCost }),
  getStats: () => api.get('/maintenance/stats'),
  getPredictions: () => api.get('/maintenance/predictions'),
}

// Analytics API
export const analyticsApi = {
  getFleet: (period = '24h') => api.get('/analytics/fleet', { params: { period } }),
  getUsagePatterns: () => api.get('/analytics/usage-patterns'),
  getCosts: (period = '30d') => api.get('/analytics/costs', { params: { period } }),
  getAnomalies: () => api.get('/analytics/anomalies'),
}

// Auth API
export const authApi = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  register: (data: { email: string; password: string; firstName: string; lastName: string }) => api.post('/auth/register', data),
  refresh: (refreshToken: string) => api.post('/auth/refresh', { refresh_token: refreshToken }),
  me: () => api.get('/auth/me'),
}

export default api
