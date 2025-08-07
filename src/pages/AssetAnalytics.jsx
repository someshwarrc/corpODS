import React from 'react'
import { motion } from 'framer-motion'
import { LineChart, AreaChart, RadialBarChart } from '../components/charts'
import DashboardGrid from '../components/GridLayout'
import usePersistedLayout from '../hooks/usePersistedLayout'
import './DashboardPage.css'

const AssetAnalytics = () => {
  // Sample data for Asset Predictive Analytics
  const equipmentHealthData = [
    { name: 'Jan', pumps: 85, compressors: 92, turbines: 78, pipelines: 95 },
    { name: 'Feb', pumps: 82, compressors: 88, turbines: 80, pipelines: 93 },
    { name: 'Mar', pumps: 78, compressors: 85, turbines: 75, pipelines: 91 },
    { name: 'Apr', pumps: 75, compressors: 82, turbines: 72, pipelines: 89 },
    { name: 'May', pumps: 73, compressors: 79, turbines: 70, pipelines: 87 },
    { name: 'Jun', pumps: 70, compressors: 75, turbines: 68, pipelines: 85 }
  ]

  const maintenanceCostsData = [
    { month: 'Jan', planned: 120000, unplanned: 45000, total: 165000 },
    { month: 'Feb', planned: 135000, unplanned: 38000, total: 173000 },
    { month: 'Mar', planned: 142000, unplanned: 52000, total: 194000 },
    { month: 'Apr', planned: 128000, unplanned: 41000, total: 169000 },
    { month: 'May', planned: 151000, unplanned: 35000, total: 186000 },
    { month: 'Jun', planned: 139000, unplanned: 29000, total: 168000 }
  ]

  const failurePredictionData = [
    { equipment: 'Pump-101', risk: 85, color: '#E84545' },
    { equipment: 'Compressor-A2', risk: 72, color: '#F6D44D' },
    { equipment: 'Turbine-T3', risk: 45, color: '#58B947' },
    { equipment: 'Valve-V15', risk: 91, color: '#E84545' },
    { equipment: 'Heat Exchanger', risk: 38, color: '#58B947' },
    { equipment: 'Separator-S4', risk: 67, color: '#F6D44D' }
  ]

  const assetUtilizationData = [
    { name: 'Drilling', value: 78, fill: '#0072CE' },
    { name: 'Production', value: 92, fill: '#58B947' },
    { name: 'Refining', value: 85, fill: '#00AEEF' },
    { name: 'Transportation', value: 69, fill: '#F6D44D' }
  ]

  const vibrationTrendData = [
    { time: '00:00', bearing1: 2.1, bearing2: 1.8, bearing3: 2.3, bearing4: 1.9 },
    { time: '04:00', bearing1: 2.3, bearing2: 2.1, bearing3: 2.5, bearing4: 2.0 },
    { time: '08:00', bearing1: 2.8, bearing2: 2.4, bearing3: 2.9, bearing4: 2.2 },
    { time: '12:00', bearing1: 3.1, bearing2: 2.7, bearing3: 3.2, bearing4: 2.5 },
    { time: '16:00', bearing1: 2.9, bearing2: 2.5, bearing3: 3.0, bearing4: 2.3 },
    { time: '20:00', bearing1: 2.6, bearing2: 2.2, bearing3: 2.7, bearing4: 2.1 },
    { time: '24:00', bearing1: 2.4, bearing2: 2.0, bearing3: 2.5, bearing4: 1.9 }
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
      { i: 'equipment-health', x: 0, y: 0, w: 6, h: 5 },
      { i: 'maintenance-costs', x: 6, y: 0, w: 6, h: 5 },
      { i: 'failure-prediction', x: 0, y: 5, w: 4, h: 10 },
      { i: 'asset-utilization', x: 4, y: 10, w: 8, h: 5 },
      { i: 'vibration-analysis', x: 4, y: 5, w: 8, h: 5 },
      { i: 'key-metrics', x: 0, y: 15, w: 12, h: 3 }
    ],
    md: [
      { i: 'equipment-health', x: 0, y: 0, w: 5, h: 5 },
      { i: 'maintenance-costs', x: 5, y: 0, w: 5, h: 5 },
      { i: 'failure-prediction', x: 0, y: 5, w: 5, h: 6 },
      { i: 'asset-utilization', x: 5, y: 5, w: 5, h: 5 },
      { i: 'vibration-analysis', x: 0, y: 11, w: 10, h: 5 },
      { i: 'key-metrics', x: 0, y: 16, w: 10, h: 3 }
    ],
    sm: [
      { i: 'equipment-health', x: 0, y: 0, w: 6, h: 5 },
      { i: 'maintenance-costs', x: 0, y: 5, w: 6, h: 5 },
      { i: 'failure-prediction', x: 0, y: 10, w: 6, h: 6 },
      { i: 'asset-utilization', x: 0, y: 16, w: 6, h: 5 },
      { i: 'vibration-analysis', x: 0, y: 21, w: 6, h: 5 },
      { i: 'key-metrics', x: 0, y: 26, w: 6, h: 3 }
    ]
  }

  // Use the persistent layout hook
  const { layouts, onLayoutChange, resetLayouts } = usePersistedLayout(
    'assetAnalytics_dashboard_layouts',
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
        <motion.div className="dashboard-header">
          <h1>Asset Predictive Analytics</h1>
          <p>Real-time equipment health monitoring and predictive maintenance insights for optimal asset performance</p>
        </motion.div>

        <DashboardGrid 
          layouts={layouts} 
          rowHeight={70}
          onLayoutChange={onLayoutChange}
          onResetLayouts={resetLayouts}
        >
          {/* Equipment Health Trend */}
          <div key="equipment-health" className="dashboard-card">
            <div className="card-header">
              <h3>Equipment Health Trend</h3>
              <div className="status-indicator healthy">
                <span className="status-dot"></span>
                System Operational
              </div>
            </div>
            <div className="chart-container">
              <LineChart
                data={equipmentHealthData}
                lines={[
                  { dataKey: 'pumps', stroke: '#0072CE', strokeWidth: 3 },
                  { dataKey: 'compressors', stroke: '#58B947', strokeWidth: 3 },
                  { dataKey: 'turbines', stroke: '#00AEEF', strokeWidth: 3 },
                  { dataKey: 'pipelines', stroke: '#F6D44D', strokeWidth: 3 }
                ]}
                height={300}
              />
            </div>
          </div>

          {/* Maintenance Costs */}
          <div key="maintenance-costs" className="dashboard-card">
            <div className="card-header">
              <h3>Maintenance Costs</h3>
            </div>
            <div className="chart-container">
              <AreaChart
                data={maintenanceCostsData}
                areas={[
                  { dataKey: 'planned', stroke: '#0072CE', fill: '#0072CE' },
                  { dataKey: 'unplanned', stroke: '#E84545', fill: '#E84545' }
                ]}
                xAxisKey="month"
                stacked={true}
                height={250}
              />
            </div>
          </div>

          {/* Asset Utilization */}
          <div key="asset-utilization" className="dashboard-card">
            <div className="card-header">
              <h3>Asset Utilization</h3>
            </div>
            <div className="chart-container">
              <RadialBarChart
                data={assetUtilizationData}
                height={250}
              />
            </div>
          </div>

          {/* Failure Prediction */}
          <div key="failure-prediction" className="dashboard-card">
            <div className="card-header">
              <h3>Failure Risk Assessment</h3>
            </div>
            <div className="risk-list">
              {failurePredictionData.map((item, index) => (
                <motion.div
                  key={item.equipment}
                  className="risk-item"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="risk-info">
                    <span className="equipment-name">{item.equipment}</span>
                    <span className="risk-value">{item.risk}%</span>
                  </div>
                  <div className="risk-bar">
                    <motion.div
                      className="risk-fill"
                      style={{ backgroundColor: item.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.risk}%` }}
                      transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Vibration Analysis */}
          <div key="vibration-analysis" className="dashboard-card">
            <div className="card-header">
              <h3>Vibration Analysis - Critical Equipment</h3>
              <div className="status-indicator warning">
                <span className="status-dot"></span>
                Monitoring Required
              </div>
            </div>
            <div className="chart-container">
              <LineChart
                data={vibrationTrendData}
                lines={[
                  { dataKey: 'bearing1', stroke: '#0072CE', strokeWidth: 2 },
                  { dataKey: 'bearing2', stroke: '#58B947', strokeWidth: 2 },
                  { dataKey: 'bearing3', stroke: '#00AEEF', strokeWidth: 2 },
                  { dataKey: 'bearing4', stroke: '#F6D44D', strokeWidth: 2 }
                ]}
                xAxisKey="time"
                yAxisLabel="mm/s"
                height={300}
              />
            </div>
          </div>

          {/* Key Metrics */}
          <div key="key-metrics" className="dashboard-card metrics-grid">
            <div className="metric-item">
              <div className="metric-value">94.2%</div>
              <div className="metric-label">Overall Equipment Effectiveness</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">12</div>
              <div className="metric-label">Critical Alerts</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">$2.3M</div>
              <div className="metric-label">Maintenance Savings</div>
            </div>
          </div>
        </DashboardGrid>
      </div>
    </motion.div>
  )
}

export default AssetAnalytics
