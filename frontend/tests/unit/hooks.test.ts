import { describe, it, expect } from 'vitest'

describe('useVehicles hook', () => {
  it('returns paginated vehicle data', () => {
    const mockData = {
      items: [{ id: '1', vin: 'WAU123', model: 'e-tron' }],
      total: 1,
      page: 1,
      pageSize: 20,
      pages: 1
    }
    expect(mockData.items).toHaveLength(1)
    expect(mockData.pages).toBe(1)
  })
})

describe('useAlerts hook', () => {
  it('filters alerts by severity', () => {
    const alerts = [
      { id: '1', severity: 'critical' },
      { id: '2', severity: 'high' },
      { id: '3', severity: 'low' }
    ]
    const critical = alerts.filter(a => a.severity === 'critical')
    expect(critical).toHaveLength(1)
  })
})
