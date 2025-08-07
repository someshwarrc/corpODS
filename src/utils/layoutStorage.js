/**
 * Utilities for managing dashboard layout persistence
 */

/**
 * Get all saved dashboard layouts from localStorage
 * @returns {Object} Object containing all saved layouts
 */
export const getAllSavedLayouts = () => {
  const savedLayouts = {}
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.includes('_dashboard_layouts')) {
      try {
        savedLayouts[key] = JSON.parse(localStorage.getItem(key))
      } catch (error) {
        console.warn(`Failed to parse layout for key ${key}:`, error)
      }
    }
  }
  
  return savedLayouts
}

/**
 * Clear all saved dashboard layouts
 */
export const clearAllLayouts = () => {
  const keysToRemove = []
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.includes('_dashboard_layouts')) {
      keysToRemove.push(key)
    }
  }
  
  keysToRemove.forEach(key => localStorage.removeItem(key))
  
  console.log(`Cleared ${keysToRemove.length} saved layouts`)
}

/**
 * Export all layouts as JSON
 * @returns {string} JSON string of all layouts
 */
export const exportLayouts = () => {
  return JSON.stringify(getAllSavedLayouts(), null, 2)
}

/**
 * Import layouts from JSON
 * @param {string} jsonString - JSON string containing layouts
 * @returns {boolean} Success status
 */
export const importLayouts = (jsonString) => {
  try {
    const layouts = JSON.parse(jsonString)
    
    Object.entries(layouts).forEach(([key, layout]) => {
      if (key.includes('_dashboard_layouts')) {
        localStorage.setItem(key, JSON.stringify(layout))
      }
    })
    
    console.log('Layouts imported successfully')
    return true
  } catch (error) {
    console.error('Failed to import layouts:', error)
    return false
  }
}

/**
 * Get storage usage for dashboard layouts
 * @returns {Object} Storage usage information
 */
export const getLayoutStorageUsage = () => {
  let totalSize = 0
  let layoutCount = 0
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key && key.includes('_dashboard_layouts')) {
      const item = localStorage.getItem(key)
      totalSize += new Blob([item]).size
      layoutCount++
    }
  }
  
  return {
    layoutCount,
    totalSize,
    totalSizeKB: (totalSize / 1024).toFixed(2),
    totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2)
  }
}
