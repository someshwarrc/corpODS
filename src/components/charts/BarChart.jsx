import React from 'react'
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

/**
 * Modular Bar Chart Component
 * @param {Object} props - Component props
 * @param {Array} props.data - Chart data array
 * @param {Array} props.bars - Array of bar configurations
 * @param {string} props.xAxisKey - Key for X-axis data
 * @param {number} props.height - Chart height (default: 300)
 * @param {boolean} props.showGrid - Show grid lines (default: true)
 * @param {boolean} props.showLegend - Show legend (default: true)
 * @param {boolean} props.stacked - Enable stacking (default: false)
 */
const BarChart = ({
  data = [],
  bars = [],
  xAxisKey = 'name',
  height = 300,
  showGrid = true,
  showLegend = true,
  stacked = false
}) => {
  const tooltipStyle = {
    backgroundColor: 'rgba(10, 10, 15, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px'
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
        <XAxis dataKey={xAxisKey} stroke="#ffffff" />
        <YAxis stroke="#ffffff" />
        <Tooltip contentStyle={tooltipStyle} />
        {showLegend && <Legend />}
        {bars.map((bar, index) => (
          <Bar
            key={bar.dataKey || index}
            dataKey={bar.dataKey}
            stackId={stacked ? (bar.stackId || '1') : undefined}
            fill={bar.fill || '#0072CE'}
            {...bar.props}
          />
        ))}
      </RechartsBarChart>
    </ResponsiveContainer>
  )
}

export default BarChart
