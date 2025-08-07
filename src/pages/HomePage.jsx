import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import DemoInstructions from '../components/DemoInstructions'
import './HomePage.css'

// Animated 3D sphere component
const AnimatedSphere = () => {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[1.2, 32, 32]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#58B947"
          roughness={0.2}
          metalness={0.6}
          distort={0.15}
          speed={1.5}
          transparent
          opacity={0.8}
        />
      </Sphere>
    </Float>
  )
}

// Floating particles component
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    position: [
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 12
    ],
    scale: Math.random() * 0.05 + 0.02
  }))

  return (
    <>
      {particles.map((particle) => (
        <Float key={particle.id} speed={Math.random() * 1 + 0.5}>
          <Sphere args={[particle.scale]} position={particle.position}>
            <meshBasicMaterial color="#0072CE" opacity={0.4} transparent />
          </Sphere>
        </Float>
      ))}
    </>
  )
}

const HomePage = () => {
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

  return (
    <motion.div
      className="homepage"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {/* 3D Background */}
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <pointLight position={[-5, -5, -5]} color="#0072CE" intensity={0.3} />
          
          <AnimatedSphere />
          <FloatingParticles />
          
          <Environment preset="night" />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <motion.div
        className="homepage-content"
        variants={containerVariants}
        initial="initial"
        animate="in"
      >
        <motion.div className="hero-section" variants={itemVariants}>
          <h1 className="hero-title">
            <span className="title-main">CorpODS</span>
            <span className="title-sub">Corporate Operations Decision Support</span>
          </h1>
          <p className="hero-description">
            Advanced analytics and monitoring solutions for oil & gas operations.
            Make data-driven decisions with real-time insights and predictive intelligence.
          </p>
        </motion.div>

        <motion.div className="features-grid" variants={itemVariants}>
          <Link to="/asset-analytics" className="feature-card">
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="card-content"
            >
              <div className="card-icon">
                <svg viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M3,3V21H21V19H19V5H17V9H15V7H13V11H11V3H9V7H7V5H5V19H3V21H1V19H3V3M5,5H7V19H5V5M9,3H11V19H9V3M13,7H15V19H13V7M17,5H19V19H17V5Z"
                  />
                </svg>
              </div>
              <h3>Asset Predictive Analytics</h3>
              <p>Monitor equipment health and predict maintenance needs with AI-powered analytics.</p>
            </motion.div>
          </Link>

          <Link to="/operations" className="feature-card">
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="card-content"
            >
              <div className="card-icon">
                <svg viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"
                  />
                </svg>
              </div>
              <h3>Operations Monitoring</h3>
              <p>Real-time operational insights and performance monitoring across all facilities.</p>
            </motion.div>
          </Link>

          <Link to="/lims" className="feature-card">
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="card-content"
            >
              <div className="card-icon">
                <svg viewBox="0 0 24 24" className="icon">
                  <path
                    fill="currentColor"
                    d="M9,2V8H7V10H9C9.57,10.17 10.13,10.34 10.67,10.53L13,5H11V2H9M16,4V6H18V8C18,9.54 17.13,10.85 15.79,11.4L12.21,12.85C11.46,13.17 11,13.91 11,14.74V16H9V18H11V22H13V18H15V16H13V14.74C13,14.32 13.21,13.96 13.53,13.79L17.11,12.34C18.59,11.68 19.56,10.21 19.9,8.5C19.97,8.17 20,7.83 20,7.5V4H16Z"
                  />
                </svg>
              </div>
              <h3>Laboratory Management</h3>
              <p>Comprehensive lab data management and quality control systems.</p>
            </motion.div>
          </Link>
        </motion.div>

        <motion.div className="cta-section" variants={itemVariants}>
          <Link to="/about" className="cta-button">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary cta-btn"
            >
              Learn More About Our Solutions
              <svg viewBox="0 0 24 24" className="cta-icon">
                <path
                  fill="currentColor"
                  d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"
                />
              </svg>
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <svg viewBox="0 0 24 24" className="scroll-icon">
          <path
            fill="currentColor"
            d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"
          />
        </svg>
      </motion.div>

      {/* Demo Instructions */}
      <DemoInstructions />
    </motion.div>
  )
}

export default HomePage
