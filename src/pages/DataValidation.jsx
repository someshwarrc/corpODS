import React from 'react'
import { motion } from 'framer-motion'
import DashboardGrid from '../components/GridLayout'
import { 
  LineChart, 
  AreaChart, 
  BarChart, 
  ComposedChart,
  RadialBarChart,
  ScatterChart 
} from '../components/charts'
import usePersistedLayout from '../hooks/usePersistedLayout'
import './DashboardPage.css'

const DataValidation = () => {
  const defaultGridLayouts = {
    lg: [
      {
        "w": 6,
        "h": 6,
        "x": 0,
        "y": 0,
        "i": "validation-summary",
        "moved": false,
        "static": false
      },
      {
        "w": 5,
        "h": 6,
        "x": 0,
        "y": 6,
        "i": "reconciliation-status",
        "moved": false,
        "static": false
      },
      {
        "w": 5,
        "h": 4,
        "x": 0,
        "y": 12,
        "i": "data-quality-score",
        "moved": false,
        "static": false
      },
      {
        "w": 6,
        "h": 6,
        "x": 6,
        "y": 0,
        "i": "processing-volume",
        "moved": false,
        "static": false
      },
      {
        "w": 7,
        "h": 4,
        "x": 5,
        "y": 14,
        "i": "validation-trends",
        "moved": false,
        "static": false
      },
      {
        "w": 7,
        "h": 4,
        "x": 5,
        "y": 6,
        "i": "error-types",
        "moved": false,
        "static": false
      },
      {
        "w": 5,
        "h": 4,
        "x": 0,
        "y": 16,
        "i": "reconciliation-matrix",
        "moved": false,
        "static": false
      },
      {
        "w": 7,
        "h": 4,
        "x": 5,
        "y": 18,
        "i": "quality-metrics",
        "moved": false,
        "static": false
      },
      {
        "w": 7,
        "h": 4,
        "x": 5,
        "y": 10,
        "i": "hourly-processing",
        "moved": false,
        "static": false
      }
    ],
    md: [
      {
        "i": "validation-summary",
        "x": 0,
        "y": 0,
        "w": 5,
        "h": 5
      },
      {
        "i": "reconciliation-status",
        "x": 5,
        "y": 0,
        "w": 5,
        "h": 5
      },
      {
        "i": "data-quality-score",
        "x": 0,
        "y": 5,
        "w": 5,
        "h": 5
      },
      {
        "i": "processing-volume",
        "x": 5,
        "y": 5,
        "w": 5,
        "h": 5
      },
      {
        "i": "validation-trends",
        "x": 0,
        "y": 10,
        "w": 10,
        "h": 6
      },
      {
        "i": "error-types",
        "x": 0,
        "y": 16,
        "w": 10,
        "h": 6
      },
      {
        "i": "reconciliation-matrix",
        "x": 0,
        "y": 22,
        "w": 10,
        "h": 6
      },
      {
        "i": "quality-metrics",
        "x": 0,
        "y": 28,
        "w": 10,
        "h": 6
      },
      {
        "i": "hourly-processing",
        "x": 0,
        "y": 34,
        "w": 10,
        "h": 6
      }
    ],
    sm: [
      {
        "i": "validation-summary",
        "x": 0,
        "y": 0,
        "w": 6,
        "h": 5
      },
      {
        "i": "reconciliation-status",
        "x": 0,
        "y": 5,
        "w": 6,
        "h": 5
      },
      {
        "i": "data-quality-score",
        "x": 0,
        "y": 10,
        "w": 6,
        "h": 5
      },
      {
        "i": "processing-volume",
        "x": 0,
        "y": 15,
        "w": 6,
        "h": 5
      },
      {
        "i": "validation-trends",
        "x": 0,
        "y": 20,
        "w": 6,
        "h": 6
      },
      {
        "i": "error-types",
        "x": 0,
        "y": 26,
        "w": 6,
        "h": 6
      },
      {
        "i": "reconciliation-matrix",
        "x": 0,
        "y": 32,
        "w": 6,
        "h": 6
      },
      {
        "i": "quality-metrics",
        "x": 0,
        "y": 38,
        "w": 6,
        "h": 6
      },
      {
        "i": "hourly-processing",
        "x": 0,
        "y": 44,
        "w": 6,
        "h": 6
      }
    ]
  }

  const { 
    layouts, 
    onLayoutChange, 
    resetLayouts 
  } = usePersistedLayout(
    'dataValidation_dashboard_layouts',
    defaultGridLayouts
  )

  // Sample data for validation metrics
  const validationTrendsData = [
    { month: 'Jan', validRecords: 95.5, invalidRecords: 4.5, totalRecords: 45200 },
    { month: 'Feb', validRecords: 97.2, invalidRecords: 2.8, totalRecords: 48100 },
    { month: 'Mar', validRecords: 94.8, invalidRecords: 5.2, totalRecords: 52300 },
    { month: 'Apr', validRecords: 98.1, invalidRecords: 1.9, totalRecords: 49800 },
    { month: 'May', validRecords: 96.7, invalidRecords: 3.3, totalRecords: 51200 },
    { month: 'Jun', validRecords: 97.9, invalidRecords: 2.1, totalRecords: 53700 }
  ]

  const reconciliationData = [
    { source: 'Field Data', matched: 92.3, unmatched: 7.7 },
    { source: 'Lab Results', matched: 96.8, unmatched: 3.2 },
    { source: 'Financial', matched: 89.5, unmatched: 10.5 },
    { source: 'Regulatory', matched: 98.2, unmatched: 1.8 },
    { source: 'Third Party', matched: 85.7, unmatched: 14.3 }
  ]

  const errorTypesData = [
    { type: 'Missing Values', count: 125, percentage: 32.5 },
    { type: 'Format Errors', count: 89, percentage: 23.1 },
    { type: 'Range Violations', count: 76, percentage: 19.7 },
    { type: 'Duplicate Records', count: 45, percentage: 11.7 },
    { type: 'Reference Errors', count: 35, percentage: 9.1 },
    { type: 'Logic Errors', count: 15, percentage: 3.9 }
  ]

  const dataQualityScores = [
    { category: 'Completeness', score: 94.2, target: 95.0 },
    { category: 'Accuracy', score: 97.8, target: 98.0 },
    { category: 'Consistency', score: 92.1, target: 93.0 },
    { category: 'Timeliness', score: 89.5, target: 90.0 },
    { category: 'Validity', score: 96.3, target: 95.0 }
  ]

  const reconciliationStatusData = [
    { week: 'W1', automated: 85.2, manual: 14.8, exceptions: 5.3 },
    { week: 'W2', automated: 87.6, manual: 12.4, exceptions: 4.1 },
    { week: 'W3', automated: 89.1, manual: 10.9, exceptions: 3.8 },
    { week: 'W4', automated: 91.3, manual: 8.7, exceptions: 2.9 }
  ]

  const processingVolumeData = [
    { hour: '00:00', volume: 1200, errors: 15 },
    { hour: '04:00', volume: 2800, errors: 28 },
    { hour: '08:00', volume: 5400, errors: 52 },
    { hour: '12:00', volume: 6800, errors: 41 },
    { hour: '16:00', volume: 5200, errors: 38 },
    { hour: '20:00', volume: 3100, errors: 22 }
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
          <h1>Data Validation & Reconciliation</h1>
          <p>Comprehensive data quality monitoring, validation rules, and automated reconciliation processes</p>
        </motion.div>

        <DashboardGrid 
          layouts={layouts} 
          rowHeight={70}
          onLayoutChange={onLayoutChange}
          onResetLayouts={resetLayouts}
        >
          {/* Validation Summary */}
          <div key="validation-summary" className="dashboard-card">
            <div className="card-header">
              <h3>Validation Summary</h3>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem'}}>
              <div className="metric-item">
                <div className="metric-value">97.2%</div>
                <div className="metric-label">Data Validity</div>
                <div className="metric-change positive">+1.8%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">53,742</div>
                <div className="metric-label">Records Processed</div>
                <div className="metric-change positive">+4.2%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">1,538</div>
                <div className="metric-label">Issues Found</div>
                <div className="metric-change negative">-12.5%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">24min</div>
                <div className="metric-label">Avg Resolution</div>
                <div className="metric-change positive">-8.3%</div>
              </div>
            </div>
          </div>

          {/* Reconciliation Status */}
          <div key="reconciliation-status" className="dashboard-card">
            <div className="card-header">
              <h3>Reconciliation Status</h3>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem'}}>
              <div className="metric-item">
                <div className="metric-value">89.1%</div>
                <div className="metric-label">Auto-Matched</div>
                <div className="metric-change positive">+2.4%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">8.7%</div>
                <div className="metric-label">Manual Review</div>
                <div className="metric-change negative">-1.8%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">2.2%</div>
                <div className="metric-label">Exceptions</div>
                <div className="metric-change negative">-0.6%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">15min</div>
                <div className="metric-label">Avg Cycle Time</div>
                <div className="metric-change positive">-5.2%</div>
              </div>
            </div>
          </div>

          {/* Data Quality Score */}
          <div key="data-quality-score" className="dashboard-card">
            <div className="card-header">
              <h3>Data Quality Score</h3>
            </div>
            <div className="chart-container">
              <RadialBarChart
                data={dataQualityScores.map(item => ({ 
                  ...item, 
                  value: item.score,
                  fill: item.score >= item.target ? '#58B947' : '#FF6B6B' 
                }))}
                dataKey="value"
                height={140}
                innerRadius="30%"
                outerRadius="80%"
              />
            </div>
          </div>

          {/* Processing Volume */}
          <div key="processing-volume" className="dashboard-card">
            <div className="card-header">
              <h3>Processing Volume</h3>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem'}}>
              <div className="metric-item">
                <div className="metric-value">2.1M</div>
                <div className="metric-label">Daily Records</div>
                <div className="metric-change positive">+6.8%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">95.3%</div>
                <div className="metric-label">Success Rate</div>
                <div className="metric-change positive">+1.2%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">4.7%</div>
                <div className="metric-label">Error Rate</div>
                <div className="metric-change negative">-1.2%</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">12.5GB</div>
                <div className="metric-label">Data Volume</div>
                <div className="metric-change positive">+8.9%</div>
              </div>
            </div>
          </div>

          {/* Validation Trends */}
          <div key="validation-trends" className="dashboard-card">
            <div className="card-header">
              <h3>Validation Trends</h3>
            </div>
            <div className="chart-container">
              <ComposedChart
                data={validationTrendsData}
                height={200}
                showLegend={true}
                xAxisKey="month"
                bars={[
                  { dataKey: 'validRecords', fill: '#58B947', name: 'Valid Records' },
                  { dataKey: 'invalidRecords', fill: '#FF6B6B', name: 'Invalid Records' }
                ]}
                lines={[
                  { dataKey: 'totalRecords', stroke: '#0072CE', name: 'Total Records' }
                ]}
              />
            </div>
          </div>

          {/* Error Types */}
          <div key="error-types" className="dashboard-card">
            <div className="card-header">
              <h3>Error Distribution</h3>
            </div>
            <div className="chart-container">
              <BarChart
                data={errorTypesData}
                bars={[
                  { dataKey: 'count', fill: '#FF6B6B', name: 'Error Count' }
                ]}
                xAxisKey="type"
                height={200}
                showLegend={false}
              />
            </div>
          </div>

          {/* Reconciliation Matrix */}
          <div key="reconciliation-matrix" className="dashboard-card">
            <div className="card-header">
              <h3>Reconciliation by Source</h3>
            </div>
            <div className="chart-container">
              <BarChart
                data={reconciliationData}
                bars={[
                  { dataKey: 'matched', fill: '#58B947', name: 'Matched %' }
                ]}
                xAxisKey="source"
                height={200}
                showLegend={false}
              />
            </div>
          </div>

          {/* Quality Metrics */}
          <div key="quality-metrics" className="dashboard-card">
            <div className="card-header">
              <h3>Quality Metrics vs Target</h3>
            </div>
            <div className="chart-container">
              <ComposedChart
                data={dataQualityScores}
                height={200}
                showLegend={true}
                xAxisKey="category"
                bars={[
                  { dataKey: 'score', fill: '#0072CE', name: 'Score' }
                ]}
                lines={[
                  { dataKey: 'target', stroke: '#FF6B6B', name: 'Target' }
                ]}
              />
            </div>
          </div>

          {/* Hourly Processing */}
          <div key="hourly-processing" className="dashboard-card">
            <div className="card-header">
              <h3>Hourly Processing Volume</h3>
            </div>
            <div className="chart-container">
              <AreaChart
                data={processingVolumeData}
                areas={[
                  { 
                    dataKey: 'volume', 
                    stroke: '#0072CE', 
                    fill: '#0072CE', 
                    name: 'Volume' 
                  }
                ]}
                xAxisKey="hour"
                height={200}
                showLegend={false}
              />
            </div>
          </div>

        </DashboardGrid>
      </div>
    </motion.div>
  )
}

export default DataValidation
