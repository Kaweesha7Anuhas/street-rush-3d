import { useEffect, useRef } from 'react'
import { HeroScene } from '../scene/HeroScene'

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Initialize the scene
    const scene = new HeroScene(containerRef.current)

    // Cleanup when component unmounts (or route changes)
    return () => {
      scene.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', minHeight: '400px', cursor: 'grab' }}
    />
  )
}
