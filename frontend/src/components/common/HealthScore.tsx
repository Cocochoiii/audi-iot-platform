import clsx from 'clsx'

interface HealthScoreProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
}

export default function HealthScore({ score, size = 'md' }: HealthScoreProps) {
  const color = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'
  const sizes = { sm: 'text-sm', md: 'text-lg', lg: 'text-2xl' }

  return <span className={clsx('font-bold', color, sizes[size])}>{score.toFixed(0)}%</span>
}
