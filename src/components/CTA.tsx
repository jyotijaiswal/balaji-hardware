import { BUSINESS } from '../data/business'
import './CTA.css'

export default function CTA() {
  return (
    <section className="section cta">
      <div className="container cta-inner">
        <h2>Starting a job this week?</h2>
        <p>Call ahead and we'll have what you need ready at the counter.</p>
        <a href={BUSINESS.phoneHref} className="btn btn-primary cta-btn">Call {BUSINESS.phone}</a>
      </div>
    </section>
  )
}
