import React, { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { InteractiveSphere, FloatingParticles } from '../components/3d'
import { useInView } from '../hooks/useInView'
import Chatbot from '../components/Chatbot/Chatbot'
import './HomePage.css'

const HomePage = () => {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  
  // Intersection observer refs for scroll-triggered animations
  const [overviewRef, overviewInView, overviewHasBeenInView] = useInView()
  const [kpiRef, kpiInView, kpiHasBeenInView] = useInView()
  const [chartsRef, chartsInView, chartsHasBeenInView] = useInView()

  // Sample data for KPI charts
  const revenueData = [
    { month: 'Jan', revenue: 12.5, target: 10 },
    { month: 'Feb', revenue: 15.2, target: 12 },
    { month: 'Mar', revenue: 18.8, target: 15 },
    { month: 'Apr', revenue: 22.1, target: 18 },
    { month: 'May', revenue: 25.6, target: 20 },
    { month: 'Jun', revenue: 28.3, target: 22 }
  ]

  const monthlyTrendData = [
    { month: 'Q1', value: 45.2 },
    { month: 'Q2', value: 52.8 },
    { month: 'Q3', value: 48.1 },
    { month: 'Q4', value: 61.5 }
  ]

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.8
  }

  const containerVariants = {
    initial: { opacity: 0 },
    in: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    initial: { y: 50, opacity: 0 },
    in: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  }

  // Chart-specific animation variants for scroll-triggered animations
  const chartItemVariants = {
    initial: { y: 50, opacity: 0, scale: 0.9 },
    in: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.0,
        ease: 'easeOut',
        delay: 0.2
      }
    }
  }

  return (
    <motion.div
      className="homepage"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {/* Hero Title Overlay */}
      <motion.div
        className="hero-title-overlay"
        variants={itemVariants}
        initial="initial"
        animate="in"
      >
        <h1 className="hero-title-main">
          <span className="title-main">CorpODS</span>
          <span className="title-sub">Corporate Operations Decision Support</span>
        </h1>
      </motion.div>

      {/* 3D Background - Positioned on right half with cursor interaction */}
      <div className="canvas-container-right">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 10]} intensity={1.2} />
          <pointLight position={[-10, -10, -10]} color="#0072CE" intensity={0.5} />
          <spotLight position={[0, 10, 0]} angle={0.3} penumbra={0.2} intensity={0.8} color="#58B947" />
          
          <InteractiveSphere />
          <FloatingParticles />
          
          <Environment preset="night" />
        </Canvas>
      </div>

      {/* Left Side - Combined Overview and KPI Section */}
      <motion.div
        className="left-content-section"
        variants={containerVariants}
        initial="initial"
        animate="in"
      >
        {/* Overview Content Card */}
        <motion.div
          ref={overviewRef}
          className="overview-card-left"
          variants={itemVariants}
          initial="initial"
          animate={overviewHasBeenInView ? "in" : "initial"}
        >
          <div className="card-header">
            <h3>Overview</h3>
            <div className="status-indicator">
              <span className="status-dot active"></span>
              <span>All Systems Operational</span>
            </div>
          </div>
          <div className="overview-content">
            <p>
              Advanced analytics and monitoring solutions for oil & gas operations. 
              Make data-driven decisions with real-time insights and predictive intelligence.
            </p>
          </div>
        </motion.div>

        {/* KPI Cards and Revenue Visuals */}
        <motion.div 
          ref={kpiRef}
          className="kpi-section-left" 
          variants={itemVariants}
          initial="initial"
          animate={kpiHasBeenInView ? "in" : "initial"}
        >
          <div className="kpi-cards-left">
            <div className="kpi-card primary">
              <div className="kpi-header">
                <h4>Total Revenue</h4>
                <span className="trend-up">↗</span>
              </div>
              <div className="kpi-value">$125.8M</div>
              <div className="kpi-change">+12.5% vs last quarter</div>
            </div>

            <div className="kpi-card">
              <div className="kpi-header">
                <h4>Monthly Target</h4>
                <span className="trend-up">↗</span>
              </div>
              <div className="kpi-value">$22.1M</div>
              <div className="kpi-change">Above target by 8%</div>
            </div>

            <div className="kpi-card">
              <div className="kpi-header">
                <h4>Growth Rate</h4>
                <span className="trend-up">↗</span>
              </div>
              <div className="kpi-value">18.3%</div>
              <div className="kpi-change">Year over year</div>
            </div>
          </div>

          <motion.div 
            ref={chartsRef}
            className="revenue-charts-left"
            variants={chartItemVariants}
            initial="initial"
            animate={chartsHasBeenInView ? "in" : "initial"}
          >
            <motion.div 
              className="chart-card"
              variants={chartItemVariants}
              initial="initial"
              animate={chartsHasBeenInView ? "in" : "initial"}
            >
              <h4>Revenue vs Target (Monthly)</h4>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={revenueData}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#58B947"
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#58B947' }}
                    strokeDasharray={chartsHasBeenInView ? "0" : "1000"}
                    strokeDashoffset={chartsHasBeenInView ? "0" : "1000"}
                    style={{
                      transition: 'stroke-dashoffset 2s ease-in-out 0.5s'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#0072CE"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ r: 3, fill: '#0072CE' }}
                    style={{
                      opacity: chartsHasBeenInView ? 1 : 0,
                      transition: 'opacity 1s ease-in-out 1s'
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div 
              className="chart-card"
              variants={chartItemVariants}
              initial="initial"
              animate={chartsHasBeenInView ? "in" : "initial"}
            >
              <h4>Quarterly Trend</h4>
              <ResponsiveContainer width="100%" height={120}>
                <AreaChart data={monthlyTrendData}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#58B947" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#58B947" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#58B947"
                    strokeWidth={2}
                    fillOpacity={chartsHasBeenInView ? 1 : 0}
                    fill="url(#colorRevenue)"
                    style={{
                      transition: 'fill-opacity 1.5s ease-in-out 0.7s'
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Navigation - Compact */}
      <motion.div
        className="bottom-navigation"
        variants={containerVariants}
        initial="initial"
        animate="in"
      >
        <motion.div className="compact-links" variants={itemVariants}>
          <Link to="/asset-analytics" className="compact-link">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="compact-card"
            >
              <div className="compact-icon">
                <svg viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M3,3V21H21V19H19V5H17V9H15V7H13V11H11V3H9V7H7V5H5V19H3V21H1V19H3V3M5,5H7V19H5V5M9,3H11V19H9V3M13,7H15V19H13V7M17,5H19V19H17V5Z"
                  />
                </svg>
              </div>
              <span>Asset Analytics</span>
            </motion.div>
          </Link>

          <Link to="/operations" className="compact-link">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="compact-card"
            >
              <div className="compact-icon">
                <svg viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"
                  />
                </svg>
              </div>
              <span>Operations</span>
            </motion.div>
          </Link>

          <Link to="/lims" className="compact-link">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="compact-card"
            >
              <div className="compact-icon">
                <svg viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M9,2V8H7V10H9C9.57,10.17 10.13,10.34 10.67,10.53L13,5H11V2H9M16,4V6H18V8C18,9.54 17.13,10.85 15.79,11.4L12.21,12.85C11.46,13.17 11,13.91 11,14.74V16H9V18H11V22H13V18H15V16H13V14.74C13,14.32 13.21,13.96 13.53,13.79L17.11,12.34C18.59,11.68 19.56,10.21 19.9,8.5C19.97,8.17 20,7.83 20,7.5V4H16Z"
                  />
                </svg>
              </div>
              <span>LIMS</span>
            </motion.div>
          </Link>

          <Link to="/data-validation" className="compact-link">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="compact-card"
            >
              <div className="compact-icon">
                <svg viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11.5C15.4,12.1 16,13.1 16,14V18C16,19.1 15.1,20 14,20H10C8.9,20 8,19.1 8,18V14C8,13.1 8.6,12.1 9.2,11.5V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.5,8.7 10.5,10V11.5H13.5V10C13.5,8.7 12.8,8.2 12,8.2Z"
                  />
                </svg>
              </div>
              <span>Data Validation</span>
            </motion.div>
          </Link>

          <Link to="/about" className="compact-link">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="compact-card about-link"
            >
              <span>Learn More</span>
              <svg viewBox="0 0 24 24" className="compact-arrow">
                <path
                  fill="currentColor"
                  d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"
                />
              </svg>
            </motion.div>
          </Link>
        </motion.div>

        {/* Interaction hint - Updated */}
        <motion.div 
          className="interaction-hint"
          variants={itemVariants}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          <span>Navigate to explore our dashboard solutions</span>
        </motion.div>
      </motion.div>

      {/* Floating Chatbot Button */}
      <motion.button
        className="chatbot-float-button"
        onClick={() => setIsChatbotOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, type: "spring", stiffness: 300 }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
        </svg>
        <span className="chat-tooltip">Need help? Chat with us!</span>
      </motion.button>

      {/* Chatbot Component */}
      <Chatbot 
        isOpen={isChatbotOpen} 
        onClose={() => setIsChatbotOpen(false)} 
      />
    </motion.div>
  )
}

export default HomePage
