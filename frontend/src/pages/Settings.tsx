import { useState } from 'react'
import { useAuthStore } from '../store/authStore'

export default function Settings() {
  const user = useAuthStore((state) => state.user)
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Profile</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">First Name</label>
            <input type="text" className="input mt-1" defaultValue={user?.firstName} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Last Name</label>
            <input type="text" className="input mt-1" defaultValue={user?.lastName} />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" className="input mt-1" defaultValue={user?.email} disabled />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Notifications</h2>
        <label className="flex items-center gap-3">
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} className="w-4 h-4" />
          <span>Enable email notifications for alerts</span>
        </label>
      </div>
    </div>
  )
}
