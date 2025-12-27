import { Brain } from 'lucide-react'

export default function PredictionsList({ predictions }: { predictions: any[] }) {
  if (!predictions.length) return <p className="text-gray-500 text-center py-4">No predictions available</p>

  return (
    <div className="space-y-3">
      {predictions.map((pred, idx) => (
        <div key={idx} className="p-3 bg-purple-50 rounded-lg border border-purple-100">
          <div className="flex items-center gap-2 mb-2">
            <Brain size={16} className="text-purple-600" />
            <span className="font-medium text-purple-900">{pred.component}</span>
          </div>
          <p className="text-sm text-purple-700">Confidence: {(pred.confidence * 100).toFixed(0)}%</p>
        </div>
      ))}
    </div>
  )
}
