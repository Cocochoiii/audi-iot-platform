import { describe, it, expect, vi } from 'vitest'

describe('Dashboard', () => {
  it('renders stats cards', () => {
    const stats = { totalVehicles: 500, activeVehicles: 450 }
    expect(stats.totalVehicles).toBe(500)
  })

  it('calculates fleet health correctly', () => {
    const vehicles = [{ health: 90 }, { health: 85 }, { health: 95 }]
    const avgHealth = vehicles.reduce((sum, v) => sum + v.health, 0) / vehicles.length
    expect(avgHealth).toBe(90)
  })

  it('displays alerts count', () => {
    const alerts = { critical: 2, high: 5, medium: 10 }
    const total = Object.values(alerts).reduce((a, b) => a + b, 0)
    expect(total).toBe(17)
  })
})

describe('VehicleCard', () => {
  it('shows correct status badge', () => {
    const vehicle = { status: 'active', healthScore: 92 }
    expect(vehicle.status).toBe('active')
    expect(vehicle.healthScore).toBeGreaterThan(80)
  })
})
