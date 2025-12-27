import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const data = [
  { name: 'Excellent (>90%)', value: 320, color: '#22c55e' },
  { name: 'Good (70-90%)', value: 120, color: '#3b82f6' },
  { name: 'Fair (50-70%)', value: 45, color: '#f59e0b' },
  { name: 'Poor (<50%)', value: 15, color: '#ef4444' },
]

export default function FleetHealthChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}
