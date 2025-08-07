import React from 'react'
import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts'
import './DashboardPage.css'

const LIMS = () => {
  // Sample data for Laboratory Information Management System
  const qualityTrendsData = [
    { date: '2024-01', sulfur: 0.12, density: 0.852, viscosity: 28.5, water: 0.08 },
    { date: '2024-02', sulfur: 0.11, density: 0.848, viscosity: 29.2, water: 0.06 },
    { date: '2024-03', sulfur: 0.13, density: 0.855, viscosity: 27.8, water: 0.09 },
    { date: '2024-04', sulfur: 0.10, density: 0.847, viscosity: 28.9, water: 0.05 },
    { date: '2024-05', sulfur: 0.14, density: 0.858, viscosity: 26.7, water: 0.07 },
    { date: '2024-06', sulfur: 0.09, density: 0.845, viscosity: 29.8, water: 0.04 }
  ]

  const sampleStatusData = [
    { name: 'Completed', value: 245, fill: '#66bb6a' },
    { name: 'In Progress', value: 89, fill: '#ffa726' },
    { name: 'Pending', value: 156, fill: '#ffeb3b' },
    { name: 'Failed QC', value: 23, fill: '#ff6b6b' }
  ]

  const testResultsData = [
    { test: 'API Gravity', result: 32.5, specification: '30-35', status: 'Pass' },
    { test: 'Sulfur Content', result: 0.09, specification: '<0.15', status: 'Pass' },
    { test: 'Water Content', result: 0.04, specification: '<0.1', status: 'Pass' },
    { test: 'Salt Content', result: 8.2, specification: '<10', status: 'Pass' },
    { test: 'Reid Vapor Pressure', result: 7.8, specification: '6.2-10.1', status: 'Pass' },
    { test: 'Octane Rating', result: 89.5, specification: '>87', status: 'Pass' }
  ]

  const batchAnalysisData = [
    { batch: 'B001', quality: 95, volume: 5000 },
    { batch: 'B002', quality: 92, volume: 4800 },
    { batch: 'B003', quality: 97, volume: 5200 },
    { batch: 'B004', quality: 89, volume: 4600 },
    { batch: 'B005', quality: 94, volume: 5100 },
    { batch: 'B006', quality: 98, volume: 5300 },
    { batch: 'B007', quality: 91, volume: 4900 },
    { batch: 'B008', quality: 96, volume: 5250 }
  ]

  const complianceData = [
    { parameter: 'Environmental', value: 95, fullMark: 100 },
    { parameter: 'Safety', value: 98, fullMark: 100 },
    { parameter: 'Quality', value: 92, fullMark: 100 },
    { parameter: 'Regulatory', value: 97, fullMark: 100 },
    { parameter: 'Process', value: 94, fullMark: 100 },
    { parameter: 'Documentation', value: 96, fullMark: 100 }
  ]

  const instrumentStatusData = [
    { instrument: 'GC-MS Unit 1', status: 'Operational', lastCalibration: '2024-06-15', nextMaintenance: '2024-07-15' },
    { instrument: 'HPLC Unit 2', status: 'Maintenance', lastCalibration: '2024-06-10', nextMaintenance: '2024-07-10' },
    { instrument: 'ICP-OES', status: 'Operational', lastCalibration: '2024-06-18', nextMaintenance: '2024-07-18' },
    { instrument: 'FTIR Spectrometer', status: 'Operational', lastCalibration: '2024-06-12', nextMaintenance: '2024-07-12' },
    { instrument: 'Karl Fischer', status: 'Calibration Due', lastCalibration: '2024-05-20', nextMaintenance: '2024-06-20' },
    { instrument: 'Viscometer', status: 'Operational', lastCalibration: '2024-06-14', nextMaintenance: '2024-07-14' }
  ]

  const contaminantTrendsData = [
    { month: 'Jan', lead: 0.002, mercury: 0.001, benzene: 0.5, toluene: 0.8 },
    { month: 'Feb', lead: 0.001, mercury: 0.001, benzene: 0.4, toluene: 0.7 },
    { month: 'Mar', lead: 0.003, mercury: 0.002, benzene: 0.6, toluene: 0.9 },
    { month: 'Apr', lead: 0.001, mercury: 0.001, benzene: 0.3, toluene: 0.6 },
    { month: 'May', lead: 0.002, mercury: 0.001, benzene: 0.4, toluene: 0.7 },
    { month: 'Jun', lead: 0.001, mercury: 0.001, benzene: 0.3, toluene: 0.5 }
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
          <h1>Laboratory Information Management System</h1>
          <p>Comprehensive lab data management and quality control analytics</p>
        </motion.div>

        <motion.div
          className="dashboard-grid"
          variants={containerVariants}
          initial="initial"
          animate="in"
        >
          {/* Quality Trends */}
          <motion.div className="dashboard-card large" variants={itemVariants}>
            <div className="card-header">
              <h3>Quality Parameter Trends</h3>
              <div className="status-indicator healthy">
                <span className="status-dot"></span>
                Within Specifications
              </div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={qualityTrendsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#ffffff" />
                  <YAxis stroke="#ffffff" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 10, 15, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="sulfur" stroke="#667eea" strokeWidth={3} name="Sulfur (%)" />
                  <Line type="monotone" dataKey="density" stroke="#764ba2" strokeWidth={3} name="Density (g/cm³)" />
                  <Line type="monotone" dataKey="viscosity" stroke="#f093fb" strokeWidth={3} name="Viscosity (cSt)" />
                  <Line type="monotone" dataKey="water" stroke="#f5576c" strokeWidth={3} name="Water Content (%)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Sample Status */}
          <motion.div className="dashboard-card medium" variants={itemVariants}>
            <div className="card-header">
              <h3>Sample Analysis Status</h3>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={sampleStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sampleStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 10, 15, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Compliance Dashboard */}
          <motion.div className="dashboard-card medium" variants={itemVariants}>
            <div className="card-header">
              <h3>Compliance Score</h3>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={complianceData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="parameter" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Compliance"
                    dataKey="value"
                    stroke="#667eea"
                    fill="#667eea"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 10, 15, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Test Results */}
          <motion.div className="dashboard-card medium" variants={itemVariants}>
            <div className="card-header">
              <h3>Recent Test Results</h3>
            </div>
            <div className="test-results-list">
              {testResultsData.map((test, index) => (
                <motion.div
                  key={test.test}
                  className="test-item"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="test-info">
                    <span className="test-name">{test.test}</span>
                    <span className="test-spec">{test.specification}</span>
                  </div>
                  <div className="test-result">
                    <span className="result-value">{test.result}</span>
                    <span className={`status-badge ${test.status.toLowerCase()}`}>
                      {test.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Batch Quality Analysis */}
          <motion.div className="dashboard-card large" variants={itemVariants}>
            <div className="card-header">
              <h3>Batch Quality vs Volume Analysis</h3>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <ScatterChart data={batchAnalysisData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="volume" stroke="#ffffff" name="Volume" unit="bbl" />
                  <YAxis dataKey="quality" stroke="#ffffff" name="Quality" unit="%" />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{
                      backgroundColor: 'rgba(10, 10, 15, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Scatter name="Batches" dataKey="quality" fill="#667eea" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Contaminant Trends */}
          <motion.div className="dashboard-card large" variants={itemVariants}>
            <div className="card-header">
              <h3>Contaminant Level Monitoring</h3>
              <div className="status-indicator healthy">
                <span className="status-dot"></span>
                Below Regulatory Limits
              </div>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={contaminantTrendsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#ffffff" />
                  <YAxis stroke="#ffffff" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 10, 15, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="lead" stackId="1" stroke="#667eea" fill="#667eea" fillOpacity={0.6} name="Lead (ppm)" />
                  <Area type="monotone" dataKey="mercury" stackId="2" stroke="#764ba2" fill="#764ba2" fillOpacity={0.6} name="Mercury (ppm)" />
                  <Area type="monotone" dataKey="benzene" stackId="3" stroke="#f093fb" fill="#f093fb" fillOpacity={0.6} name="Benzene (%)" />
                  <Area type="monotone" dataKey="toluene" stackId="4" stroke="#f5576c" fill="#f5576c" fillOpacity={0.6} name="Toluene (%)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Instrument Status */}
          <motion.div className="dashboard-card medium" variants={itemVariants}>
            <div className="card-header">
              <h3>Instrument Status</h3>
            </div>
            <div className="instrument-list">
              {instrumentStatusData.map((instrument, index) => (
                <motion.div
                  key={instrument.instrument}
                  className="instrument-item"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="instrument-info">
                    <span className="instrument-name">{instrument.instrument}</span>
                    <span className={`instrument-status ${instrument.status.toLowerCase().replace(' ', '-')}`}>
                      {instrument.status}
                    </span>
                  </div>
                  <div className="maintenance-info">
                    <small>Last Cal: {instrument.lastCalibration}</small>
                    <small>Next Maint: {instrument.nextMaintenance}</small>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key Laboratory Metrics */}
          <motion.div className="dashboard-card metrics-grid" variants={itemVariants}>
            <div className="metric-item">
              <div className="metric-value">99.2%</div>
              <div className="metric-label">Test Accuracy</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">4.2h</div>
              <div className="metric-label">Avg Turnaround</div>
            </div>
            <div className="metric-item">
              <div className="metric-value">95.8%</div>
              <div className="metric-label">Quality Compliance</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default LIMS
