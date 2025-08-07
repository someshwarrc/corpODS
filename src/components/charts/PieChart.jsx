import React from 'react'
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

/**
 * Modular Pie Chart Component
 * @param {Object} props - Component props
 * @param {Array} props.data - Chart data array
 * @param {string} props.dataKey - Key for pie values (default: 'value')
 * @param {string} props.nameKey - Key for pie labels (default: 'name')
 * @param {number} props.height - Chart height (default: 300)
 * @param {boolean} props.showLegend - Show legend (default: true)
 * @param {Array} props.colors - Array of colors for pie segments
 * @param {number} props.innerRadius - Inner radius for donut chart (default: 0)
 * @param {number} props.outerRadius - Outer radius (default: 80)
 */
const PieChart = ({
  data = [],
  dataKey = 'value',
  nameKey = 'name',
  height = 300,
  showLegend = true,
  colors = ['#0072CE', '#58B947', '#00AEEF', '#F6D44D', '#E84545', '#004A99'],
  innerRadius = 0,
  outerRadius = 80
}) => {
  const tooltipStyle = {
    backgroundColor: 'rgba(10, 10, 15, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px'
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsPieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={2}
          dataKey={dataKey}
          nameKey={nameKey}
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={entry.fill || entry.color || colors[index % colors.length]} 
            />
          ))}
        </Pie>
        <Tooltip contentStyle={tooltipStyle} />
        {showLegend && <Legend />}
      </RechartsPieChart>
    </ResponsiveContainer>
  )
}

export default PieChart
