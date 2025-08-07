import React from 'react'
import {
  ScatterChart as RechartsScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts'

/**
 * Modular Scatter Chart Component
 * @param {Object} props - Component props
 * @param {Array} props.data - Chart data array
 * @param {Array} props.scatters - Array of scatter plot configurations
 * @param {string} props.xAxisKey - Key for X-axis data
 * @param {string} props.yAxisKey - Key for Y-axis data
 * @param {number} props.height - Chart height (default: 300)
 * @param {boolean} props.showGrid - Show grid lines (default: true)
 * @param {boolean} props.showLegend - Show legend (default: true)
 * @param {Array} props.referenceLines - Reference lines configuration
 */
const ScatterChart = ({
  data = [],
  scatters = [],
  xAxisKey = 'x',
  yAxisKey = 'y',
  height = 300,
  showGrid = true,
  showLegend = true,
  referenceLines = []
}) => {
  const tooltipStyle = {
    backgroundColor: 'rgba(10, 10, 15, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px'
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsScatterChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />}
        <XAxis dataKey={xAxisKey} stroke="#ffffff" />
        <YAxis dataKey={yAxisKey} stroke="#ffffff" />
        <Tooltip contentStyle={tooltipStyle} />
        {showLegend && <Legend />}
        {referenceLines.map((line, index) => (
          <ReferenceLine
            key={index}
            x={line.x}
            y={line.y}
            stroke={line.stroke || '#ffffff'}
            strokeDasharray={line.strokeDasharray || '3 3'}
            label={line.label}
          />
        ))}
        {scatters.map((scatter, index) => (
          <Scatter
            key={scatter.name || index}
            name={scatter.name}
            data={scatter.data || data}
            fill={scatter.fill || '#0072CE'}
            {...scatter.props}
          />
        ))}
      </RechartsScatterChart>
    </ResponsiveContainer>
  )
}

export default ScatterChart
