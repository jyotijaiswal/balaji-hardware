import { Link } from 'react-router-dom'
import { BUSINESS, HOURS_SUMMARY } from '../data/business'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="nav-logo">
            <span className="nav-logo-mark">BH</span>
            <span className="nav-logo-text">
              {BUSINESS.name}
              <span className="nav-logo-sub">Jaigaon</span>
            </span>
          </Link>
          <p>{BUSINESS.address}</p>
        </div>

        <div className="footer-cols">
          <div>
            <h4>Shop</h4>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
            <a
              href={`https://maps.google.com/maps?q=${BUSINESS.mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 {BUSINESS.name}. {HOURS_SUMMARY}.</p>
      </div>
    </footer>
  )
}
