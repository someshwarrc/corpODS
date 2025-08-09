import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import AssetAnalytics from './pages/AssetAnalytics'
import OperationsMonitoring from './pages/OperationsMonitoring'
import LIMS from './pages/LIMS'
import DataValidation from './pages/DataValidation'
import About from './pages/About'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/asset-analytics" element={<AssetAnalytics />} />
            <Route path="/operations" element={<OperationsMonitoring />} />
            <Route path="/lims" element={<LIMS />} />
            <Route path="/data-validation" element={<DataValidation />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  )
}

export default App
