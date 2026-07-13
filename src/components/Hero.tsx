import { Link } from 'react-router-dom'
import CorrugatedPattern from './CorrugatedPattern'
import { BUSINESS, HOURS_SUMMARY } from '../data/business'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <CorrugatedPattern className="hero-pattern" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">M.G Road · Jaigaon · Mon–Sat</span>
          <h1>Everything to build, fix, and finish the job.</h1>
          <p className="hero-sub">
            Plumbing supplies, steel sheets, pipes and fittings, and the general hardware
            every renovation or construction job needs — all under one roof on M.G Road.
          </p>
          <div className="hero-actions">
            <a href={BUSINESS.phoneHref} className="btn btn-primary">Call {BUSINESS.phone}</a>
            <Link to="/contact" className="btn btn-ghost">Get directions</Link>
          </div>
          <div className="hero-meta">
            <div>
              <span className="eyebrow">Hours</span>
              <p>{HOURS_SUMMARY}</p>
            </div>
            <div>
              <span className="eyebrow">Specialty</span>
              <p>Hardware &amp; plumbing</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://jaigaonpage.in/wp-content/uploads/2024/07/Balaji-Hardware-Jaigaon.jpg"
            alt="Storefront of Balaji Hardware on M.G Road, Jaigaon"
          />
        </div>
      </div>
    </section>
  )
}
