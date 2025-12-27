import { create } from 'zustand'
import type { Vehicle, VehicleFilters } from '../types'

interface VehicleState {
  vehicles: Vehicle[]
  selectedVehicle: Vehicle | null
  filters: VehicleFilters
  isLoading: boolean
  setVehicles: (vehicles: Vehicle[]) => void
  setSelectedVehicle: (vehicle: Vehicle | null) => void
  setFilters: (filters: Partial<VehicleFilters>) => void
  setLoading: (loading: boolean) => void
}

export const useVehicleStore = create<VehicleState>((set) => ({
  vehicles: [],
  selectedVehicle: null,
  filters: { status: 'all', search: '' },
  isLoading: false,
  setVehicles: (vehicles) => set({ vehicles }),
  setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  setLoading: (isLoading) => set({ isLoading }),
}))
