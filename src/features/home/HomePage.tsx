import { Link } from 'react-router-dom'
import { Play, Map, Trophy } from 'lucide-react'
import { Button } from '../../shared/ui/Button'
import './HomePage.css'

export function HomePage() {
  return (
    <div className="homepage">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav__logo">
          STREET<span>RUSH</span>3D
        </div>
        <div className="nav__links">
          <a href="#explore">Explore</a>
          <a href="#how-to-play">How to Play</a>
        </div>
        <Link to="/play" style={{ textDecoration: 'none' }}>
          <Button variant="primary" style={{ padding: '8px 24px', fontSize: '1.2rem' }}>
            Play Now
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero__content">
          <h1 className="hero__title">
            STREET
            <br />
            RUSH 3D
          </h1>
          <p className="hero__tagline">Skate. Survive. Collect. Repeat.</p>
          <p className="hero__desc">
            An endless 3D skateboarding survival game. Dodge traffic, jump hazards, and collect
            coins in a stylized urban world.
          </p>

          <div className="hero__ctas">
            <Link to="/play" style={{ textDecoration: 'none' }}>
              <Button variant="primary">
                <Play fill="currentColor" size={20} style={{ marginRight: '8px' }} />
                PLAY NOW
              </Button>
            </Link>
            <a href="#explore" style={{ textDecoration: 'none' }}>
              <Button variant="secondary">Explore the World</Button>
            </a>
          </div>

          <p className="hero__meta">Free to play · No login · Desktop & mobile</p>
        </div>

        {/* 3D Scene Placeholder (Phase 2B) */}
        <div className="hero__scene-placeholder">
          <div className="hero__scene-label">3D Showcase Loading (Phase 2B)</div>
        </div>
      </header>

      {/* Features / Previews (Minimal for Phase 2A) */}
      <section id="explore" className="features">
        <h2 className="section-title">Explore the World</h2>
        <div className="features__grid">
          <div className="feature-card">
            <Map size={32} color="var(--color-primary)" />
            <h3>6 Unique Environments</h3>
            <p>From the Modern City to Neon Night City, the road never ends.</p>
          </div>
          <div className="feature-card">
            <Trophy size={32} color="var(--color-reward)" />
            <h3>Collect & Customize</h3>
            <p>Earn coins to unlock new boards, outfits, and skateboard effects.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
