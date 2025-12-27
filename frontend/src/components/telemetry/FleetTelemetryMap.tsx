interface FleetTelemetryMapProps {
  metric: string
}

export default function FleetTelemetryMap({ metric }: FleetTelemetryMapProps) {
  return (
    <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center">
      <p className="text-gray-500">Fleet map showing {metric} - Use Mapbox/Google Maps</p>
    </div>
  )
}
