import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../../shared/ui/Button'

export function PlayPage() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '4rem',
          color: 'var(--color-primary)',
          marginBottom: '1rem',
        }}
      >
        GAME IN DEVELOPMENT
      </h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '400px' }}>
        The 3D game engine is currently being built. The homepage showcase is the next milestone.
      </p>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <Button variant="secondary">
          <ArrowLeft size={20} style={{ marginRight: '8px' }} />
          Back to Home
        </Button>
      </Link>
    </div>
  )
}
