import type { TelemetryPoint } from '../../types'

interface TelemetryGaugesProps {
  telemetry?: TelemetryPoint
}

export default function TelemetryGauges({ telemetry }: TelemetryGaugesProps) {
  if (!telemetry) return <div className="animate-pulse h-32 bg-gray-100 rounded-lg" />

  const gauges = [
    { label: 'Speed', value: telemetry.speedKmh, unit: 'km/h', max: 250 },
    { label: 'Battery', value: telemetry.batteryLevel, unit: '%', max: 100 },
    { label: 'Motor Temp', value: telemetry.motorTemperature, unit: '°C', max: 100 },
    { label: 'Battery Temp', value: telemetry.batteryTemperature, unit: '°C', max: 60 },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {gauges.map((gauge) => (
        <div key={gauge.label} className="text-center p-4 bg-gray-50 rounded-lg">
          <p className="text-3xl font-bold">{gauge.value.toFixed(1)}</p>
          <p className="text-sm text-gray-500">{gauge.unit}</p>
          <p className="text-xs text-gray-400 mt-1">{gauge.label}</p>
        </div>
      ))}
    </div>
  )
}
