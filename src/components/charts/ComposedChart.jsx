import React from 'react'
import {
  ComposedChart as RechartsComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

/**
 * Modular Composed Chart Component (Bar + Line combination)
 * @param {Object} props - Component props
 * @param {Array} props.data - Chart data array
 * @param {Array} props.bars - Array of bar configurations
 * @param {Array} props.lines - Array of line configurations
 * @param {string} props.xAxisKey - Key for X-axis data
 * @param {number} props.height - Chart height (default: 300)
 * @param {boolean} props.showGrid - Show grid lines (default: true)
 * @param {boolean} props.showLegend - Show legend (default: true)
 * @param {boolean} props.dualYAxis - Enable dual Y axis (default: false)
 */
const ComposedChart = ({
  data = [],
  bars = [],
  lines = [],
  xAxisKey = 'name',
  height = 300,
  showGrid = true,
  showLegend = true,
  dualYAxis = false
}) => {
  const tooltipStyle = {
    backgroundColor: 'rgba(10, 10, 15, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px'
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsComposedChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
        <XAxis dataKey={xAxisKey} stroke="#ffffff" />
        <YAxis yAxisId="left" stroke="#ffffff" />
        {dualYAxis && <YAxis yAxisId="right" orientation="right" stroke="#ffffff" />}
        <Tooltip contentStyle={tooltipStyle} />
        {showLegend && <Legend />}
        {bars.map((bar, index) => (
          <Bar
            key={bar.dataKey || index}
            yAxisId={bar.yAxisId || 'left'}
            dataKey={bar.dataKey}
            fill={bar.fill || '#0072CE'}
            name={bar.name}
            {...bar.props}
          />
        ))}
        {lines.map((line, index) => (
          <Line
            key={line.dataKey || index}
            yAxisId={line.yAxisId || 'left'}
            type={line.type || 'monotone'}
            dataKey={line.dataKey}
            stroke={line.stroke || '#58B947'}
            strokeWidth={line.strokeWidth || 2}
            name={line.name}
            {...line.props}
          />
        ))}
      </RechartsComposedChart>
    </ResponsiveContainer>
  )
}

export default ComposedChart
