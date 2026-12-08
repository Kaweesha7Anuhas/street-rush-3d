import { useEffect, useRef, useState } from 'react'
import { HeroScene } from '../scene/HeroScene'

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [webglError, setWebglError] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    // 1. Check WebGL Support
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      if (!gl) {
        setWebglError(true)
        return
      }
    } catch {
      setWebglError(true)
      return
    }

    // 2. Respect Reduced Motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      // In a real app, we'd render a static image here.
      // For now, we'll just skip the animation.
      return
    }

    // 3. Initialize Scene
    const scene = new HeroScene(containerRef.current)

    return () => {
      scene.dispose()
    }
  }, [])

  if (webglError) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          minHeight: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <p style={{ color: 'var(--color-text-muted)' }}>3D showcase requires WebGL support.</p>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', minHeight: '400px', cursor: 'crosshair' }}
    />
  )
}
