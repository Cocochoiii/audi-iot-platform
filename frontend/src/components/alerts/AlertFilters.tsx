interface AlertFiltersProps {
  severity?: string
  onSeverityChange: (severity?: string) => void
}

export default function AlertFilters({ severity, onSeverityChange }: AlertFiltersProps) {
  const severities = ['all', 'critical', 'high', 'medium', 'low', 'info']

  return (
    <div className="flex gap-2 mb-4">
      {severities.map((s) => (
        <button
          key={s}
          onClick={() => onSeverityChange(s === 'all' ? undefined : s)}
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            (s === 'all' && !severity) || s === severity
              ? 'bg-audi-red text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </button>
      ))}
    </div>
  )
}
