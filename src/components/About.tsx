import './About.css'

const PHOTOS = [
  {
    src: 'https://jaigaonpage.in/wp-content/uploads/2024/07/Balaji-Hardware-Jaigaon-1.jpg',
    alt: 'Balaji Hardware shop exterior, M.G Road, Jaigaon',
  },
  {
    src: 'https://jaigaonpage.in/wp-content/uploads/2024/07/Balaji-Hardware-Jaigaon-inside.jpg',
    alt: 'Inside Balaji Hardware, shelves stocked with hardware supplies',
  },
]

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-inner">
        <div className="about-copy">
          <span className="eyebrow">About the shop</span>
          <h2>A hardware shop built for the whole job, not just part of it.</h2>
          <p>
            Balaji Hardware has stocked M.G Road with the materials Jaigaon builds with —
            from the plumbing fittings behind the wall to the steel sheets overhead. Whether
            it's a small repair or a full construction project, we keep the basics in stock
            so you're not chasing three shops for one job.
          </p>
          <div className="about-badge">
            <span>Hardware</span>
            <span>Plumbing</span>
          </div>
        </div>
        <div className="about-gallery">
          {PHOTOS.map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} />
          ))}
        </div>
      </div>
    </section>
  )
}
