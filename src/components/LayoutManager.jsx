import React, { useState } from 'react'
import { getAllSavedLayouts, clearAllLayouts, exportLayouts, importLayouts, getLayoutStorageUsage } from '../utils/layoutStorage'
import './LayoutManager.css'

const LayoutManager = ({ isOpen, onClose }) => {
  const [storageUsage, setStorageUsage] = useState(getLayoutStorageUsage())
  const [importData, setImportData] = useState('')
  const [message, setMessage] = useState('')

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all saved dashboard layouts? This action cannot be undone.')) {
      clearAllLayouts()
      setStorageUsage(getLayoutStorageUsage())
      setMessage('All layouts cleared successfully!')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const handleExport = () => {
    const layouts = exportLayouts()
    const blob = new Blob([layouts], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `dashboard-layouts-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    setMessage('Layouts exported successfully!')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleImport = () => {
    if (!importData) {
      setMessage('Please paste the layout data to import')
      return
    }
    
    const success = importLayouts(importData)
    if (success) {
      setStorageUsage(getLayoutStorageUsage())
      setMessage('Layouts imported successfully!')
      setImportData('')
    } else {
      setMessage('Failed to import layouts. Please check the data format.')
    }
    setTimeout(() => setMessage(''), 3000)
  }

  const handleFileImport = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImportData(e.target.result)
      }
      reader.readAsText(file)
    }
  }

  if (!isOpen) return null

  const savedLayouts = getAllSavedLayouts()
  const dashboards = Object.keys(savedLayouts)

  return (
    <div className="layout-manager-overlay">
      <div className="layout-manager">
        <div className="layout-manager-header">
          <h2>Dashboard Layout Manager</h2>
          <button className="close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
        </div>

        <div className="layout-manager-content">
          {/* Storage Usage */}
          <section className="storage-info">
            <h3>Storage Usage</h3>
            <div className="storage-stats">
              <div className="stat-item">
                <span className="stat-value">{storageUsage.layoutCount}</span>
                <span className="stat-label">Saved Dashboards</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{storageUsage.totalSizeKB} KB</span>
                <span className="stat-label">Storage Used</span>
              </div>
            </div>
          </section>

          {/* Saved Layouts */}
          <section className="saved-layouts">
            <h3>Saved Dashboard Layouts</h3>
            {dashboards.length > 0 ? (
              <ul className="dashboard-list">
                {dashboards.map(key => (
                  <li key={key} className="dashboard-item">
                    <span className="dashboard-name">
                      {key.replace('_dashboard_layouts', '').replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="dashboard-info">
                      {Object.keys(savedLayouts[key]).join(', ')} breakpoints
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-layouts">No saved layouts found</p>
            )}
          </section>

          {/* Actions */}
          <section className="layout-actions">
            <h3>Actions</h3>
            <div className="action-buttons">
              <button className="export-btn" onClick={handleExport}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                </svg>
                Export Layouts
              </button>
              <button className="clear-btn" onClick={handleClearAll}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                </svg>
                Clear All Layouts
              </button>
            </div>
          </section>

          {/* Import */}
          <section className="layout-import">
            <h3>Import Layouts</h3>
            <div className="import-section">
              <input 
                type="file" 
                accept=".json" 
                onChange={handleFileImport}
                className="file-input"
                id="layout-file-input"
              />
              <label htmlFor="layout-file-input" className="file-input-label">
                Choose File
              </label>
              <textarea
                value={importData}
                onChange={(e) => setImportData(e.target.value)}
                placeholder="Or paste JSON layout data here..."
                className="import-textarea"
                rows={4}
              />
              <button 
                className="import-btn" 
                onClick={handleImport}
                disabled={!importData}
              >
                Import Layouts
              </button>
            </div>
          </section>

          {/* Message */}
          {message && (
            <div className="layout-message">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LayoutManager
