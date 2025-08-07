import { useState, useEffect, useCallback } from 'react'

/**
 * Custom hook for managing grid layouts with localStorage persistence
 * @param {string} storageKey - Unique key for localStorage
 * @param {Object} defaultLayouts - Default layout configuration
 * @returns {Object} - Layout state and handlers
 */
const usePersistedLayout = (storageKey, defaultLayouts) => {
  const [layouts, setLayouts] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      if (saved) {
        const parsedLayouts = JSON.parse(saved)
        // Merge with defaults to ensure all breakpoints exist
        return {
          ...defaultLayouts,
          ...parsedLayouts
        }
      }
    } catch (error) {
      console.warn('Failed to load layouts from localStorage:', error)
    }
    return defaultLayouts
  })

  // Save layouts to localStorage whenever they change
  const saveLayouts = useCallback((newLayouts) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(newLayouts))
      setLayouts(newLayouts)
    } catch (error) {
      console.error('Failed to save layouts to localStorage:', error)
    }
  }, [storageKey])

  // Handle layout change from react-grid-layout
  const onLayoutChange = useCallback((layout, allLayouts) => {
    // Only save if the layout actually changed
    const layoutsChanged = JSON.stringify(allLayouts) !== JSON.stringify(layouts)
    if (layoutsChanged) {
      saveLayouts(allLayouts)
    }
  }, [layouts, saveLayouts])

  // Reset to default layouts
  const resetLayouts = useCallback(() => {
    try {
      localStorage.removeItem(storageKey)
      setLayouts(defaultLayouts)
    } catch (error) {
      console.error('Failed to reset layouts:', error)
    }
  }, [storageKey, defaultLayouts])

  // Get layout for specific breakpoint
  const getLayoutForBreakpoint = useCallback((breakpoint) => {
    return layouts[breakpoint] || []
  }, [layouts])

  return {
    layouts,
    onLayoutChange,
    resetLayouts,
    saveLayouts,
    getLayoutForBreakpoint
  }
}

export default usePersistedLayout
