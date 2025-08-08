import { useEffect, useRef, useState } from 'react'

/**
 * Custom hook for intersection observer
 * Returns true when the element comes into view
 */
export const useInView = (options = {}) => {
  const [isInView, setIsInView] = useState(false)
  const [hasBeenInView, setHasBeenInView] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (!hasBeenInView) {
            setHasBeenInView(true)
          }
        } else {
          setIsInView(false)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
        ...options
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [hasBeenInView])

  return [ref, isInView, hasBeenInView]
}
