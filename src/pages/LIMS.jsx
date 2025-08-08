import React from 'react'
import { motion } from 'framer-motion'
import DashboardGrid from '../components/GridLayout'
import usePersistedLayout from '../hooks/usePersistedLayout'
import {
  LineChart,
  AreaChart,
  PieChart,
  ScatterChart
} from '../components/charts'
import { 
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip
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

  // Grid layout configuration for different breakpoints
  const defaultGridLayouts = {
    lg: [
      { i: 'quality-trends', x: 0, y: 0, w: 8, h: 6 },
      { i: 'sample-status', x: 8, y: 0, w: 4, h: 5 },
      { i: 'compliance-score', x: 8, y: 5, w: 4, h: 5 },
      { i: 'test-results', x: 0, y: 6, w: 4, h: 7 },
      { i: 'batch-quality', x: 4, y: 6, w: 4, h: 6 },
      { i: 'contaminant-trends', x: 0, y: 13, w: 8, h: 6 },
      { i: 'instrument-status', x: 8, y: 10, w: 4, h: 9 },
      { i: 'key-metrics', x: 0, y: 19, w: 8, h: 2 }
    ],
    md: [
      { i: 'quality-trends', x: 0, y: 0, w: 10, h: 5 },
      { i: 'sample-status', x: 0, y: 5, w: 5, h: 5 },
      { i: 'compliance-score', x: 5, y: 5, w: 5, h: 5 },
      { i: 'test-results', x: 0, y: 10, w: 5, h: 7 },
      { i: 'batch-quality', x: 5, y: 10, w: 5, h: 5 },
      { i: 'contaminant-trends', x: 0, y: 17, w: 10, h: 5 },
      { i: 'instrument-status', x: 5, y: 15, w: 5, h: 7 },
      { i: 'key-metrics', x: 0, y: 22, w: 10, h: 3 }
    ],
    sm: [
      { i: 'quality-trends', x: 0, y: 0, w: 6, h: 5 },
      { i: 'sample-status', x: 0, y: 5, w: 6, h: 5 },
      { i: 'compliance-score', x: 0, y: 10, w: 6, h: 5 },
      { i: 'test-results', x: 0, y: 15, w: 6, h: 7 },
      { i: 'batch-quality', x: 0, y: 22, w: 6, h: 5 },
      { i: 'contaminant-trends', x: 0, y: 27, w: 6, h: 5 },
      { i: 'instrument-status', x: 0, y: 32, w: 6, h: 7 },
      { i: 'key-metrics', x: 0, y: 39, w: 6, h: 3 }
    ]
  }

  // Use the persistent layout hook
  const { layouts, onLayoutChange, resetLayouts } = usePersistedLayout(
    'lims_dashboard_layouts',
    defaultGridLayouts
  )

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

        <DashboardGrid 
          layouts={layouts} 
          rowHeight={60}
          onLayoutChange={onLayoutChange}
          onResetLayouts={resetLayouts}
        >
          {/* Quality Trends */}
          <div key="quality-trends" className="dashboard-card">
            <div className="card-header">
              <h3>Quality Parameter Trends</h3>
              <div className="status-indicator healthy">
                <span className="status-dot"></span>
                Within Specifications
              </div>
            </div>
            <div className="chart-container">
              <LineChart
                data={qualityTrendsData}
                lines={[
                  { dataKey: 'sulfur', stroke: '#0072CE', strokeWidth: 3, name: 'Sulfur (%)' },
                  { dataKey: 'density', stroke: '#58B947', strokeWidth: 3, name: 'Density (g/cm³)' },
                  { dataKey: 'viscosity', stroke: '#00AEEF', strokeWidth: 3, name: 'Viscosity (cSt)' },
                  { dataKey: 'water', stroke: '#E84545', strokeWidth: 3, name: 'Water Content (%)' }
                ]}
                xAxisKey="date"
                height={300}
              />
            </div>
          </div>

          {/* Sample Status */}
          <div key="sample-status" className="dashboard-card">
            <div className="card-header">
              <h3>Sample Analysis Status</h3>
            </div>
            <div className="chart-container">
              <PieChart
                data={sampleStatusData}
                height={250}
                innerRadius={60}
              />
            </div>
          </div>

          {/* Compliance Dashboard */}
          <div key="compliance-score" className="dashboard-card">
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
                    stroke="#0072CE"
                    fill="#0072CE"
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
          </div>

          {/* Test Results */}
          <div key="test-results" className="dashboard-card">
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
          </div>

          {/* Batch Quality Analysis */}
          <div key="batch-quality" className="dashboard-card">
            <div className="card-header">
              <h3>Batch Quality vs Volume Analysis</h3>
            </div>
            <div className="chart-container">
              <ScatterChart
                data={batchAnalysisData}
                xAxisKey="volume"
                yAxisKey="quality"
                height={300}
                scatters={[
                  { name: 'Batches', fill: '#0072CE', data: batchAnalysisData }
                ]}
              />
            </div>
          </div>

          {/* Contaminant Trends */}
          <div key="contaminant-trends" className="dashboard-card">
            <div className="card-header">
              <h3>Contaminant Level Monitoring</h3>
              <div className="status-indicator healthy">
                <span className="status-dot"></span>
                Below Regulatory Limits
              </div>
            </div>
            <div className="chart-container">
              <AreaChart
                data={contaminantTrendsData}
                areas={[
                  { dataKey: 'lead', stroke: '#0072CE', fill: '#0072CE', stackId: '1', name: 'Lead (ppm)' },
                  { dataKey: 'mercury', stroke: '#58B947', fill: '#58B947', stackId: '2', name: 'Mercury (ppm)' },
                  { dataKey: 'benzene', stroke: '#00AEEF', fill: '#00AEEF', stackId: '3', name: 'Benzene (%)' },
                  { dataKey: 'toluene', stroke: '#E84545', fill: '#E84545', stackId: '4', name: 'Toluene (%)' }
                ]}
                xAxisKey="month"
                height={300}
              />
            </div>
          </div>

          {/* Instrument Status */}
          <div key="instrument-status" className="dashboard-card">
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
          </div>

          {/* Key Laboratory Metrics */}
          <div key="key-metrics" className="dashboard-card metrics-grid">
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
          </div>
        </DashboardGrid>
      </div>
    </motion.div>
  )
}

export default LIMS
