import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

const About = () => {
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
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    initial: { y: 30, opacity: 0 },
    in: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  }

  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon">
          <path
            fill="currentColor"
            d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M11,6V14L17.25,10.5L11,6Z"
          />
        </svg>
      ),
      title: 'Real-time Monitoring',
      description: 'Monitor your operations 24/7 with real-time data streaming and instant alerts for critical parameters.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon">
          <path
            fill="currentColor"
            d="M9,2V8H7V10H9C9.57,10.17 10.13,10.34 10.67,10.53L13,5H11V2H9M16,4V6H18V8C18,9.54 17.13,10.85 15.79,11.4L12.21,12.85C11.46,13.17 11,13.91 11,14.74V16H9V18H11V22H13V18H15V16H13V14.74C13,14.32 13.21,13.96 13.53,13.79L17.11,12.34C18.59,11.68 19.56,10.21 19.9,8.5C19.97,8.17 20,7.83 20,7.5V4H16Z"
          />
        </svg>
      ),
      title: 'Advanced Analytics',
      description: 'Leverage AI and machine learning for predictive maintenance and optimization of your oil & gas operations.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon">
          <path
            fill="currentColor"
            d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11.5C15.4,11.5 16,12.4 16,13V16C16,16.6 15.6,17 15,17H9C8.4,17 8,16.6 8,16V13C8,12.4 8.4,11.5 9,11.5V10C9,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.2,8.7 10.2,10V11.5H13.8V10C13.8,8.7 12.8,8.2 12,8.2Z"
          />
        </svg>
      ),
      title: 'Security & Compliance',
      description: 'Enterprise-grade security with full regulatory compliance for oil & gas industry standards.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon">
          <path
            fill="currentColor"
            d="M3,3V21H21V19H19V5H17V9H15V7H13V11H11V3H9V7H7V5H5V19H3V21H1V19H3V3M5,5H7V19H5V5M9,3H11V19H9V3M13,7H15V19H13V7M17,5H19V19H17V5Z"
          />
        </svg>
      ),
      title: 'Data Integration',
      description: 'Seamlessly integrate data from multiple sources including SCADA, DCS, and laboratory systems.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon">
          <path
            fill="currentColor"
            d="M10,4H14V13L17.5,9.5L18.92,10.92L12,17.84L5.08,10.92L6.5,9.5L10,13V4Z"
          />
        </svg>
      ),
      title: 'Scalable Architecture',
      description: 'Built on modern cloud infrastructure that scales with your operations from single wells to enterprise-wide deployments.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="feature-icon">
          <path
            fill="currentColor"
            d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"
          />
        </svg>
      ),
      title: '24/7 Support',
      description: 'Round-the-clock technical support and monitoring services to ensure uninterrupted operations.'
    }
  ]

  const stats = [
    { value: '500+', label: 'Wells Monitored' },
    { value: '50+', label: 'Facilities Connected' },
    { value: '99.9%', label: 'System Uptime' },
    { value: '24/7', label: 'Monitoring' }
  ]

  return (
    <motion.div
      className="about-page"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="about-container">
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="initial"
          animate="in"
        >
          {/* Hero Section */}
          <motion.section className="about-hero" variants={itemVariants}>
            <div className="hero-content">
              <h1>About CorpODS</h1>
              <p className="hero-description">
                CorpODS (Corporate Operations Decision Support System) is a comprehensive 
                platform designed specifically for oil and gas operations. We combine 
                cutting-edge technology with deep industry expertise to deliver actionable 
                insights that drive operational excellence.
              </p>
            </div>
            <div className="hero-visual">
              <motion.div
                className="floating-card"
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <div className="card-icon">
                  <svg viewBox="0 0 24 24" className="icon">
                    <path
                      fill="currentColor"
                      d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"
                    />
                  </svg>
                </div>
                <h3>Real-time Insights</h3>
              </motion.div>
            </div>
          </motion.section>

          {/* Stats Section */}
          <motion.section className="about-stats" variants={itemVariants}>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="stat-item"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Mission Section */}
          <motion.section className="about-mission" variants={itemVariants}>
            <div className="mission-content">
              <h2>Our Mission</h2>
              <p>
                To empower oil and gas companies with intelligent decision support systems 
                that transform operational data into actionable insights. We believe that 
                data-driven decisions are the key to safer, more efficient, and more 
                profitable operations.
              </p>
              <div className="mission-points">
                <div className="mission-point">
                  <div className="point-icon">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"
                      />
                    </svg>
                  </div>
                  <span>Optimize operational efficiency through predictive analytics</span>
                </div>
                <div className="mission-point">
                  <div className="point-icon">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"
                      />
                    </svg>
                  </div>
                  <span>Ensure regulatory compliance and safety standards</span>
                </div>
                <div className="mission-point">
                  <div className="point-icon">
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"
                      />
                    </svg>
                  </div>
                  <span>Minimize environmental impact and operational risks</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Features Section */}
          <motion.section className="about-features" variants={itemVariants}>
            <h2>Key Features</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="feature-card"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="feature-icon-container">
                    {feature.icon}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Technology Section */}
          <motion.section className="about-technology" variants={itemVariants}>
            <div className="technology-content">
              <h2>Built with Modern Technology</h2>
              <p>
                Our platform leverages the latest in web technologies and cloud computing 
                to deliver a seamless, responsive, and scalable solution.
              </p>
              <div className="tech-stack">
                <div className="tech-item">
                  <div className="tech-icon">React</div>
                  <span>Modern UI Framework</span>
                </div>
                <div className="tech-item">
                  <div className="tech-icon">Three.js</div>
                  <span>3D Visualization</span>
                </div>
                <div className="tech-item">
                  <div className="tech-icon">Azure</div>
                  <span>Cloud Infrastructure</span>
                </div>
                <div className="tech-item">
                  <div className="tech-icon">AI/ML</div>
                  <span>Predictive Analytics</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Contact Section */}
          <motion.section className="about-contact" variants={itemVariants}>
            <div className="contact-content">
              <h2>Get in Touch</h2>
              <p>
                Ready to transform your operations with intelligent decision support? 
                Contact our team to learn more about how CorpODS can help your organization.
              </p>
              <motion.button
                className="contact-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
                <svg viewBox="0 0 24 24" className="button-icon">
                  <path
                    fill="currentColor"
                    d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"
                  />
                </svg>
              </motion.button>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default About
