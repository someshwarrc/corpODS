import React from 'react'
import { motion } from 'framer-motion'
import { LineChart, AreaChart, BarChart, PieChart, ComposedChart } from '../components/charts'
import DashboardGrid from '../components/GridLayout'
import usePersistedLayout from '../hooks/usePersistedLayout'
import './DashboardPage.css'

const OperationsMonitoring = () => {
  // Sample data for Operations Monitoring
  const productionData = [
    { time: '00:00', crude: 850, gas: 1200, water: 120, pressure: 2400 },
    { time: '04:00', crude: 920, gas: 1350, water: 115, pressure: 2450 },
    { time: '08:00', crude: 980, gas: 1420, water: 108, pressure: 2380 },
    { time: '12:00', crude: 1050, gas: 1480, water: 105, pressure: 2420 },
    { time: '16:00', crude: 1020, gas: 1450, water: 110, pressure: 2390 },
    { time: '20:00', crude: 940, gas: 1380, water: 118, pressure: 2410 },
    { time: '24:00', crude: 880, gas: 1290, water: 122, pressure: 2440 }
  ]

  const facilitiesStatusData = [
    { name: 'Platform A', status: 'Operational', efficiency: 96 },
    { name: 'Platform B', status: 'Operational', efficiency: 94 },
    { name: 'Platform C', status: 'Maintenance', efficiency: 0 },
    { name: 'Refinery 1', status: 'Operational', efficiency: 98 },
    { name: 'Refinery 2', status: 'Operational', efficiency: 92 },
    { name: 'Pipeline A-B', status: 'Operational', efficiency: 99 }
  ]

  const wellPerformanceData = [
    { well: 'Well-001', production: 450, target: 500, efficiency: 90 },
    { well: 'Well-002', production: 380, target: 400, efficiency: 95 },
    { well: 'Well-003', production: 520, target: 550, efficiency: 94.5 },
    { well: 'Well-004', production: 290, target: 350, efficiency: 82.8 },
    { well: 'Well-005', production: 610, target: 600, efficiency: 101.7 },
    { well: 'Well-006', production: 340, target: 400, efficiency: 85 }
  ]

  const alarmDistribution = [
    { name: 'Critical', value: 5, fill: '#E84545' },
    { name: 'High', value: 12, fill: '#F6D44D' },
    { name: 'Medium', value: 28, fill: '#00AEEF' },
    { name: 'Low', value: 45, fill: '#58B947' }
  ]

  const processTemperatureData = [
    { location: 'Inlet', temp: 180, setpoint: 175, limit: 200 },
    { location: 'Separator', temp: 220, setpoint: 215, limit: 250 },
    { location: 'Heater', temp: 350, setpoint: 345, limit: 380 },
    { location: 'Distillation', temp: 280, setpoint: 275, limit: 310 },
    { location: 'Cooling', temp: 45, setpoint: 50, limit: 80 },
    { location: 'Outlet', temp: 85, setpoint: 90, limit: 120 }
  ]

  const flowRateData = [
    { time: 'Jan', inlet: 2400, outlet: 2350, waste: 50 },
    { time: 'Feb', inlet: 2600, outlet: 2520, waste: 80 },
    { time: 'Mar', inlet: 2800, outlet: 2730, waste: 70 },
    { time: 'Apr', inlet: 2500, outlet: 2430, waste: 70 },
    { time: 'May', inlet: 2700, outlet: 2620, waste: 80 },
    { time: 'Jun', inlet: 2900, outlet: 2810, waste: 90 }
  ]

  const pageVariants = {
    initial: { opacity: 0, x: 50 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -50 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.6
  }

  // Grid layout configuration
  const defaultGridLayouts = {
    lg: [
      { i: 'production-overview', x: 0, y: 0, w: 8, h: 6 },
      { i: 'facilities-status', x: 8, y: 0, w: 4, h: 9 },
      { i: 'alarm-distribution', x: 0, y: 6, w: 4, h: 5 },
      { i: 'well-performance', x: 4, y: 6, w: 4, h: 5 },
      { i: 'process-temperature', x: 0, y: 11, w: 8, h: 6 },
      { i: 'flow-rates', x: 0, y: 17, w: 8, h: 6 },
      { i: 'key-metrics', x: 8, y: 9, w: 4, h: 5 }
    ],
    md: [
      { i: 'production-overview', x: 0, y: 0, w: 10, h: 5 },
      { i: 'facilities-status', x: 0, y: 5, w: 5, h: 8 },
      { i: 'alarm-distribution', x: 5, y: 5, w: 5, h: 5 },
      { i: 'well-performance', x: 5, y: 10, w: 5, h: 5 },
      { i: 'process-temperature', x: 0, y: 13, w: 10, h: 5 },
      { i: 'flow-rates', x: 0, y: 18, w: 10, h: 5 },
      { i: 'key-metrics', x: 0, y: 23, w: 10, h: 3 }
    ],
    sm: [
      { i: 'production-overview', x: 0, y: 0, w: 6, h: 5 },
      { i: 'facilities-status', x: 0, y: 5, w: 6, h: 8 },
      { i: 'alarm-distribution', x: 0, y: 13, w: 6, h: 5 },
      { i: 'well-performance', x: 0, y: 18, w: 6, h: 5 },
      { i: 'process-temperature', x: 0, y: 23, w: 6, h: 5 },
      { i: 'flow-rates', x: 0, y: 28, w: 6, h: 5 },
      { i: 'key-metrics', x: 0, y: 33, w: 6, h: 3 }
    ]
  }

  // Use the persistent layout hook
  const { layouts, onLayoutChange, resetLayouts } = usePersistedLayout(
    'operationsMonitoring_dashboard_layouts',
    defaultGridLayouts
  )

  return (
    <motion.div
      className="dashboard-page"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Operations Monitoring</h1>
          <p>Real-time operational data, facility performance, and production monitoring for optimal efficiency</p>
        </div>

        <DashboardGrid 
          layouts={layouts} 
          rowHeight={60}
          onLayoutChange={onLayoutChange}
          onResetLayouts={resetLayouts}
        >
          {/* Production Overview */}
          <div key="production-overview" className="dashboard-card">
            <div className="card-header">
              <h3>Production Overview</h3>
              <div className="status-indicator healthy">
                <span className="status-dot"></span>
                All Systems Normal
              </div>
            </div>
            <div className="chart-container">
              <ComposedChart
                data={productionData}
                bars={[
                  { dataKey: 'crude', fill: '#0072CE', name: 'Crude Oil (bbl/h)', yAxisId: 'left' },
                  { dataKey: 'gas', fill: '#58B947', name: 'Natural Gas (mcf/h)', yAxisId: 'left' }
                ]}
                lines={[
                  { dataKey: 'pressure', stroke: '#E84545', strokeWidth: 3, name: 'Pressure (psi)', yAxisId: 'right' }
                ]}
                xAxisKey="time"
                dualYAxis={true}
                height={300}
              />
            </div>
          </div>

          {/* Facilities Status */}
          <div key="facilities-status" className="dashboard-card">
            <div className="card-header">
              <h3>Facilities Status</h3>
            </div>
            <div className="facilities-list">
              {facilitiesStatusData.map((facility, index) => (
                <motion.div
                  key={facility.name}
                  className="facility-item"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="facility-info">
                    <span className="facility-name">{facility.name}</span>
                    <span className={`facility-status ${facility.status.toLowerCase()}`}>
                      {facility.status}
                    </span>
                  </div>
                  <div className="efficiency-bar">
                    <motion.div
                      className="efficiency-fill"
                      style={{ backgroundColor: facility.efficiency > 90 ? '#58B947' : facility.efficiency > 70 ? '#F6D44D' : '#E84545' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${facility.efficiency}%` }}
                      transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                    />
                  </div>
                  <span className="efficiency-value">{facility.efficiency}%</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Alarm Distribution */}
          <div key="alarm-distribution" className="dashboard-card">
            <div className="card-header">
              <h3>Active Alarms</h3>
            </div>
            <div className="chart-container">
              <PieChart
                data={alarmDistribution}
                height={250}
                innerRadius={60}
              />
            </div>
          </div>

          {/* Well Performance */}
          <div key="well-performance" className="dashboard-card">
            <div className="card-header">
              <h3>Well Performance</h3>
            </div>
            <div className="chart-container">
              <BarChart
                data={wellPerformanceData}
                bars={[
                  { dataKey: 'production', fill: '#0072CE', name: 'Current (bbl/day)' },
                  { dataKey: 'target', fill: '#58B947', name: 'Target (bbl/day)' }
                ]}
                xAxisKey="well"
                height={250}
              />
            </div>
          </div>

          {/* Process Temperature */}
          <div key="process-temperature" className="dashboard-card">
            <div className="card-header">
              <h3>Process Temperature Monitoring</h3>
              <div className="status-indicator warning">
                <span className="status-dot"></span>
                Monitoring Required
              </div>
            </div>
            <div className="chart-container">
              <ComposedChart
                data={processTemperatureData}
                bars={[
                  { dataKey: 'temp', fill: '#0072CE', name: 'Current Temp' }
                ]}
                lines={[
                  { dataKey: 'setpoint', stroke: '#58B947', strokeWidth: 2, name: 'Setpoint' },
                  { dataKey: 'limit', stroke: '#E84545', strokeWidth: 2, name: 'Upper Limit', props: { strokeDasharray: '5 5' } }
                ]}
                xAxisKey="location"
                height={300}
              />
            </div>
          </div>

          {/* Flow Rates */}
          <div key="flow-rates" className="dashboard-card">
            <div className="card-header">
              <h3>Flow Rate Trends</h3>
            </div>
            <div className="chart-container">
              <AreaChart
                data={flowRateData}
                areas={[
                  { dataKey: 'inlet', stroke: '#0072CE', fill: '#0072CE', stackId: '1' },
                  { dataKey: 'outlet', stroke: '#58B947', fill: '#58B947', stackId: '2' },
                  { dataKey: 'waste', stroke: '#E84545', fill: '#E84545', stackId: '3' }
                ]}
                xAxisKey="time"
                height={300}
              />
            </div>
          </div>

          {/* Key Metrics */}
          <div key="key-metrics" className="dashboard-card metrics-grid">
            <div className="metric-item">
              <div className="metric-value">98.7%</div>
              <div className="metric-label">Overall Equipment Effectiveness</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">24.8K</div>
              <div className="metric-label">Daily Production (bbl)</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">6</div>
              <div className="metric-label">Active Facilities</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">99.2%</div>
              <div className="metric-label">System Uptime</div>
            </div>
          </div>
        </DashboardGrid>
      </div>
    </motion.div>
  )
}

export default OperationsMonitoring
