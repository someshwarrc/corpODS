import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Navbar.css'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/asset-analytics', label: 'Asset Predictive Analytics' },
    { path: '/operations', label: 'Operations Monitoring' },
    { path: '/lims', label: 'Laboratory Management' },
    { path: '/about', label: 'About' }
  ]

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="logo-container"
          >
            <div className="logo-icon">
              <svg viewBox="0 0 40 40" className="logo-svg">
                <circle cx="20" cy="20" r="18" stroke="url(#gradient)" strokeWidth="2" fill="none" />
                <circle cx="20" cy="20" r="10" fill="url(#gradient)" />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#58B947" />
                    <stop offset="100%" stopColor="#0072CE" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="logo-text">CorpODS</span>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-nav desktop-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <motion.span
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="nav-text"
              >
                {item.label}
              </motion.span>
              {location.pathname === item.path && (
                <motion.div
                  className="nav-indicator"
                  layoutId="navIndicator"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* User Avatar */}
        <div className="navbar-user">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="user-avatar"
          >
            <svg viewBox="0 0 24 24" className="avatar-icon">
              <path
                fill="currentColor"
                d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
              />
            </svg>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <motion.div
        className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isMenuOpen ? 'auto' : 0,
          opacity: isMenuOpen ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="mobile-nav-content">
          {navItems.map((item, index) => (
            <motion.div
              key={item.path}
              initial={{ x: -50, opacity: 0 }}
              animate={{
                x: isMenuOpen ? 0 : -50,
                opacity: isMenuOpen ? 1 : 0
              }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={item.path}
                className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </nav>
  )
}

export default Navbar
