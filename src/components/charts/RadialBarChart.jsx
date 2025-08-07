import React from 'react'
import {
  RadialBarChart as RechartsRadialBarChart,
  RadialBar,
  Legend,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

/**
 * Modular Radial Bar Chart Component
 * @param {Object} props - Component props
 * @param {Array} props.data - Chart data array
 * @param {string} props.dataKey - Key for radial bar values (default: 'value')
 * @param {number} props.height - Chart height (default: 250)
 * @param {boolean} props.showLegend - Show legend (default: true)
 * @param {string} props.innerRadius - Inner radius (default: '40%')
 * @param {string} props.outerRadius - Outer radius (default: '90%')
 * @param {number} props.minAngle - Minimum angle for segments (default: 15)
 * @param {boolean} props.clockwise - Clockwise direction (default: true)
 * @param {boolean} props.showBackground - Show background (default: true)
 */
const RadialBarChart = ({
  data = [],
  dataKey = 'value',
  height = 250,
  showLegend = true,
  innerRadius = '40%',
  outerRadius = '90%',
  minAngle = 15,
  clockwise = true,
  showBackground = true
}) => {
  const tooltipStyle = {
    backgroundColor: 'rgba(10, 10, 15, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px'
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsRadialBarChart 
        cx="50%" 
        cy="50%" 
        innerRadius={innerRadius} 
        outerRadius={outerRadius} 
        data={data}
      >
        <RadialBar
          minAngle={minAngle}
          label={{ position: 'insideStart', fill: '#fff' }}
          background={showBackground}
          clockWise={clockwise}
          dataKey={dataKey}
        />
        <Tooltip contentStyle={tooltipStyle} />
        {showLegend && (
          <Legend 
            iconSize={10} 
            layout="vertical" 
            verticalAlign="bottom" 
            wrapperStyle={{ fontSize: '12px' }} 
          />
        )}
      </RechartsRadialBarChart>
    </ResponsiveContainer>
  )
}

export default RadialBarChart
