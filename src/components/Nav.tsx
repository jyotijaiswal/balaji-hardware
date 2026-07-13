import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BUSINESS } from '../data/business'
import './Nav.css'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          <span className="nav-logo-mark">BH</span>
          <span className="nav-logo-text">
            {BUSINESS.name}
            <span className="nav-logo-sub">Jaigaon</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link-active' : undefined)}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={BUSINESS.phoneHref} className="btn btn-primary nav-cta">
            Call Now
          </a>
        </div>

        <button
          className="nav-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="nav-mobile">
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a href={BUSINESS.phoneHref} className="btn btn-primary" onClick={() => setOpen(false)}>
            Call Now
          </a>
        </div>
      )}
    </header>
  )
}
