import React from 'react'
import { motion } from 'framer-motion'
import { LineChart, AreaChart, RadialBarChart } from '../components/charts'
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

  const containerVariants = {
    initial: { opacity: 0 },
    in: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    initial: { y: 30, opacity: 0 },
    in: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  }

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
        <motion.div className="dashboard-header" variants={itemVariants}>
          <h1>Asset Predictive Analytics</h1>
          <p>Real-time equipment health monitoring and predictive maintenance insights for optimal asset performance</p>
        </motion.div>

        <motion.div
          className="dashboard-grid"
          variants={containerVariants}
          initial="initial"
          animate="in"
        >
          {/* Equipment Health Trend */}
          <motion.div className="dashboard-card large" variants={itemVariants}>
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
          </motion.div>

          {/* Maintenance Costs */}
          <motion.div className="dashboard-card medium" variants={itemVariants}>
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
          </motion.div>

          {/* Asset Utilization */}
          <motion.div className="dashboard-card medium" variants={itemVariants}>
            <div className="card-header">
              <h3>Asset Utilization</h3>
            </div>
            <div className="chart-container">
              <RadialBarChart
                data={assetUtilizationData}
                height={250}
              />
            </div>
          </motion.div>

          {/* Failure Prediction */}
          <motion.div className="dashboard-card medium" variants={itemVariants}>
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
          </motion.div>

          {/* Vibration Analysis */}
          <motion.div className="dashboard-card large" variants={itemVariants}>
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
          </motion.div>

          {/* Key Metrics */}
          <motion.div className="dashboard-card metrics-grid" variants={itemVariants}>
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
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default AssetAnalytics
