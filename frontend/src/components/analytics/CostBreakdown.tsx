import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6']

export default function CostBreakdown({ data }: { data?: any }) {
  const chartData = data?.cost_by_category ? Object.entries(data.cost_by_category).map(([name, value]) => ({ name, value })) : []

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={chartData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
          {chartData.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
        </Pie>
        <Tooltip formatter={(value: number) => `€${value.toLocaleString()}`} />
      </PieChart>
    </ResponsiveContainer>
  )
}
