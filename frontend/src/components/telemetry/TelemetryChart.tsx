import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTelemetryHistory } from '../../hooks/useTelemetry'

interface TelemetryChartProps {
  vehicleId: string
}

export default function TelemetryChart({ vehicleId }: TelemetryChartProps) {
  const { data, isLoading } = useTelemetryHistory(vehicleId)

  if (isLoading) return <div className="animate-pulse h-64 bg-gray-100 rounded-lg" />

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data?.data || []}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="timestamp" tickFormatter={(v) => new Date(v).toLocaleTimeString()} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="avg_speed" stroke="#3b82f6" name="Speed (km/h)" />
        <Line type="monotone" dataKey="avg_battery" stroke="#22c55e" name="Battery (%)" />
      </LineChart>
    </ResponsiveContainer>
  )
}
