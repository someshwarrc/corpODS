import React, { useState } from 'react'

const DemoInstructions = () => {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div style={{
      position: 'fixed',
      top: '80px',
      right: '20px',
      background: 'rgba(0, 0, 0, 0.9)',
      color: 'white',
      padding: '16px',
      borderRadius: '8px',
      maxWidth: '300px',
      fontSize: '14px',
      zIndex: '999',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h4 style={{ margin: 0, color: '#58B947' }}>Dashboard Layout Features</h4>
        <button
          onClick={() => setIsVisible(false)}
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '18px',
            cursor: 'pointer',
            padding: '2px 6px',
            borderRadius: '4px',
            transition: 'all 0.2s ease',
            lineHeight: '1'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.1)'
            e.target.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'none'
            e.target.style.color = 'rgba(255, 255, 255, 0.7)'
          }}
          title="Close instructions"
        >
          ×
        </button>
      </div>
      <ul style={{ margin: 0, paddingLeft: '18px' }}>
        <li>🔧 <strong>Resize:</strong> Drag the bottom-right corner of any widget</li>
        <li>📱 <strong>Move:</strong> Drag widgets to reposition them</li>
        <li>💾 <strong>Auto-save:</strong> Your changes are saved automatically</li>
        <li>🔄 <strong>Reset:</strong> Use the "Reset Layout" button to restore defaults</li>
        <li>⚙️ <strong>Settings:</strong> Click the gear icon in the navbar for layout management</li>
      </ul>
      <div style={{ 
        marginTop: '12px', 
        padding: '8px', 
        background: 'rgba(88, 185, 71, 0.1)', 
        borderRadius: '4px',
        border: '1px solid rgba(88, 185, 71, 0.3)'
      }}>
        <strong>Try it now:</strong> Go to any dashboard and resize/move the widgets!
      </div>
    </div>
  )
}

export default DemoInstructions
