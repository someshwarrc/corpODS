import React from 'react'
import { Responsive, WidthProvider } from 'react-grid-layout'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'
import './GridLayout.css'

const ResponsiveGridLayout = WidthProvider(Responsive)

const DashboardGrid = ({
  layouts = {},
  children,
  rowHeight = 80,
  breakpoints = { lg: 1200, md: 996, sm: 768 },
  cols = { lg: 12, md: 10, sm: 6 },
  isDraggable = true,
  isResizable = true,
  className = '',
  onLayoutChange,
  showResetButton = true,
  onResetLayouts,
  ...props
}) => {
  return (
    <div className={`dashboard-grid-container ${className}`}>
      {showResetButton && onResetLayouts && (
        <div className="grid-controls">
          <button 
            className="reset-layout-btn"
            onClick={onResetLayouts}
            title="Reset widget positions and sizes to default"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 12a8 8 0 0 1 8-8V2.5L16 6l-4 3.5V8a6 6 0 1 0 6 6h1.5a7.5 7.5 0 1 1-7.5-7.5z"/>
            </svg>
            Reset Layout
          </button>
        </div>
      )}
      <ResponsiveGridLayout
        className="layout"
        layouts={layouts}
        breakpoints={breakpoints}
        cols={cols}
        rowHeight={rowHeight}
        isDraggable={isDraggable}
        isResizable={isResizable}
        margin={[16, 16]}
        containerPadding={[16, 16]}
        useCSSTransforms={true}
        preventCollision={false}
        compactType="vertical"
        onLayoutChange={onLayoutChange}
        {...props}
      >
        {children}
      </ResponsiveGridLayout>
    </div>
  )
}

export default DashboardGrid
