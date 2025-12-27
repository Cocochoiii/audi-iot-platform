import { create } from 'zustand'
import type { Alert } from '../types'

interface AlertState {
  alerts: Alert[]
  unreadCount: number
  setAlerts: (alerts: Alert[]) => void
  markAsRead: (id: string) => void
  acknowledgeAlert: (id: string) => void
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: [],
  unreadCount: 0,
  setAlerts: (alerts) => set({ alerts, unreadCount: alerts.filter((a) => a.status === 'active').length }),
  markAsRead: (id) => set((state) => ({ alerts: state.alerts.map((a) => a.id === id ? { ...a, read: true } : a) })),
  acknowledgeAlert: (id) => set((state) => ({ alerts: state.alerts.map((a) => a.id === id ? { ...a, status: 'acknowledged' } : a) })),
}))
