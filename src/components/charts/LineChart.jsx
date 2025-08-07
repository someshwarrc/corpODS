import React from 'react'
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

/**
 * Modular Line Chart Component
 * @param {Object} props - Component props
 * @param {Array} props.data - Chart data array
 * @param {Array} props.lines - Array of line configurations
 * @param {string} props.xAxisKey - Key for X-axis data
 * @param {number} props.height - Chart height (default: 300)
 * @param {boolean} props.showGrid - Show grid lines (default: true)
 * @param {boolean} props.showLegend - Show legend (default: true)
 * @param {string} props.yAxisLabel - Y-axis label
 */
const LineChart = ({
  data = [],
  lines = [],
  xAxisKey = 'name',
  height = 300,
  showGrid = true,
  showLegend = true,
  yAxisLabel = ''
}) => {
  const tooltipStyle = {
    backgroundColor: 'rgba(10, 10, 15, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px'
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsLineChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
        <XAxis dataKey={xAxisKey} stroke="#ffffff" />
        <YAxis 
          stroke="#ffffff" 
          label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft' } : undefined}
        />
        <Tooltip contentStyle={tooltipStyle} />
        {showLegend && <Legend />}
        {lines.map((line, index) => (
          <Line
            key={line.dataKey || index}
            type={line.type || 'monotone'}
            dataKey={line.dataKey}
            stroke={line.stroke || '#0072CE'}
            strokeWidth={line.strokeWidth || 2}
            dot={{ fill: line.stroke || '#0072CE' }}
            {...line.props}
          />
        ))}
      </RechartsLineChart>
    </ResponsiveContainer>
  )
}

export default LineChart
