import { BUSINESS, SCHEDULE } from '../data/business'
import './Location.css'

export default function Location() {
  return (
    <section className="section location" id="location">
      <div className="container location-inner">
        <div className="location-info">
          <span className="eyebrow">Visit or call</span>
          <h2>Find us on M.G Road.</h2>

          <dl className="location-details">
            <div>
              <dt>Address</dt>
              <dd>{BUSINESS.address}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></dd>
            </div>
          </dl>

          <table className="location-schedule">
            <tbody>
              {SCHEDULE.map((row) => (
                <tr key={row.day} className={row.closed ? 'is-closed' : undefined}>
                  <td>{row.day}</td>
                  <td>{row.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <a
            href={`https://maps.google.com/maps?q=${BUSINESS.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary location-btn"
          >
            Get directions
          </a>
        </div>

        <div className="location-map">
          <iframe
            title="Balaji Hardware location map"
            src={`https://maps.google.com/maps?q=${BUSINESS.mapsQuery}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
