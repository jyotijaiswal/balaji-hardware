import './TrustBar.css'

const ITEMS = [
  'Mon–Sat · 8 AM – 7 PM',
  'Closed Sundays',
  'M.G Road, Jaigaon, Alipurduar',
  'Hardware & plumbing specialists',
]

export default function TrustBar() {
  return (
    <div className="trustbar">
      <div className="container trustbar-inner">
        {ITEMS.map((item) => (
          <div key={item} className="trustbar-item">
            <span className="trustbar-dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
