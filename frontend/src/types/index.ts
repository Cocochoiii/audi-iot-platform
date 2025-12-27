export interface Vehicle {
  id: string
  vin: string
  make: string
  model: string
  year: number
  status: 'active' | 'inactive' | 'maintenance'
  healthScore: number
  totalMileageKm: number
  lastLatitude?: number
  lastLongitude?: number
  firmwareVersion?: string
  lastTelemetryAt?: string
  createdAt: string
  updatedAt: string
}

export interface VehicleFilters {
  status: string
  search: string
}

export interface TelemetryPoint {
  timestamp: string
  vehicleId: string
  speedKmh: number
  batteryLevel: number
  batteryTemperature: number
  motorTemperature: number
  odometerKm: number
  latitude: number
  longitude: number
}

export interface Alert {
  id: string
  vehicleId: string
  alertType: string
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info'
  title: string
  message: string
  status: 'active' | 'acknowledged' | 'resolved'
  createdAt: string
  acknowledgedAt?: string
  resolvedAt?: string
  read?: boolean
}

export interface MaintenanceRecord {
  id: string
  vehicleId: string
  maintenanceType: 'preventive' | 'corrective' | 'predictive' | 'emergency'
  title: string
  description?: string
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled'
  scheduledDate: string
  completedDate?: string
  estimatedCost?: number
  actualCost?: number
  isPredicted: boolean
  predictionConfidence?: number
  createdAt: string
}

export interface FleetStats {
  totalVehicles: number
  activeVehicles: number
  averageHealthScore: number
  totalMileageKm: number
  vehiclesNeedingMaintenance: number
}

export interface AlertStats {
  totalActive: number
  bySeverity: Record<string, number>
  avgResolutionTimeHours: number
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  pages: number
}

export interface ApiError {
  error: string
  detail?: string
  requestId?: string
}
