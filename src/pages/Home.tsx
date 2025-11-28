import { Link } from 'react-router-dom'
import { FiClock, FiTag, FiCalendar, FiMessageCircle } from 'react-icons/fi'

export default function Home() {
  const featured = [
    {
      title: 'Knotless Braids',
      price: '$120',
      duration: '3h',
      image: 'https://images.unsplash.com/photo-1562320530-72e6a4b4f879?q=80&w=1600&auto=format&fit=crop'
    },
    {
      title: 'Box Braids',
      price: '$100',
      duration: '2.5h',
      image: 'https://images.unsplash.com/photo-1519405082521-07c1f2d0aa3b?q=80&w=1600&auto=format&fit=crop'
    },
    {
      title: 'Cornrows',
      price: '$80',
      duration: '2h',
      image: 'https://images.unsplash.com/photo-1589656966895-2f6b0c3c6499?q=80&w=1600&auto=format&fit=crop'
    }
  ]

  return (
    <div className="container">
      <div className="hero">
        <h1>Beautiful braids, booked in minutes</h1>
        <p>Discover local braiders, browse styles, and schedule your next appointment.</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <Link to="/search" className="btn primary">Search braiders</Link>
          <Link to="/catalog" className="btn">Browse catalog</Link>
          <span className="chip">Verified braiders</span>
          <span className="chip">Secure payouts</span>
          <span className="chip">Flexible scheduling</span>
        </div>
      </div>

      <div className="section-title">Trending styles</div>
      <div className="grid cards">
        {featured.map((f) => (
          <div key={f.title} className="card">
            <img className="skeleton" src={f.image} alt={f.title} />
            <div className="title">{f.title}</div>
            <div className="meta">
              <span className="pill"><FiTag /> {f.price}</span>
              <span className="pill"><FiClock /> {f.duration}</span>
              <span className="pill"><FiCalendar /> Flexible</span>
              <span className="pill"><FiMessageCircle /> Chat enabled</span>
            </div>
            <div className="actions">
              <Link to="/booking" className="btn primary">Book</Link>
              <Link to="/catalog" className="btn soft">View details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
