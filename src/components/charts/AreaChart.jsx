import React from 'react'
import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

/**
 * Modular Area Chart Component
 * @param {Object} props - Component props
 * @param {Array} props.data - Chart data array
 * @param {Array} props.areas - Array of area configurations
 * @param {string} props.xAxisKey - Key for X-axis data
 * @param {number} props.height - Chart height (default: 250)
 * @param {boolean} props.showGrid - Show grid lines (default: true)
 * @param {boolean} props.showLegend - Show legend (default: true)
 * @param {boolean} props.stacked - Enable stacking (default: false)
 */
const AreaChart = ({
  data = [],
  areas = [],
  xAxisKey = 'name',
  height = 250,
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
      <RechartsAreaChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
        <XAxis dataKey={xAxisKey} stroke="#ffffff" />
        <YAxis stroke="#ffffff" />
        <Tooltip contentStyle={tooltipStyle} />
        {showLegend && <Legend />}
        {areas.map((area, index) => (
          <Area
            key={area.dataKey || index}
            type={area.type || 'monotone'}
            dataKey={area.dataKey}
            stackId={stacked ? (area.stackId || '1') : undefined}
            stroke={area.stroke || '#0072CE'}
            fill={area.fill || area.stroke || '#0072CE'}
            fillOpacity={area.fillOpacity || 0.6}
            {...area.props}
          />
        ))}
      </RechartsAreaChart>
    </ResponsiveContainer>
  )
}

export default AreaChart
