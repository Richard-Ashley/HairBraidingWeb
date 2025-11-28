import { useEffect, useMemo, useState } from 'react'
import { FiMapPin, FiStar, FiMessageCircle, FiFilter } from 'react-icons/fi'

const data = [
  {
    name: 'Braids by Nia', rating: 4.9, location: 'Downtown',
    image: 'https://images.unsplash.com/photo-1559087867-11a6b032374a?q=80&w=1600&auto=format&fit=crop',
    specialties: ['Knotless', 'Cornrows', 'Boho']
  },
  {
    name: 'Crowned Styles', rating: 4.8, location: 'Midtown',
    image: 'https://images.unsplash.com/photo-1602714417437-65c1bb30a5f2?q=80&w=1600&auto=format&fit=crop',
    specialties: ['Box Braids', 'Kids', 'Twists']
  },
  {
    name: 'Glow Braids', rating: 4.7, location: 'Uptown',
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1600&auto=format&fit=crop',
    specialties: ['Cornrows', 'Feed-in', 'Locs']
  }
]

export default function SearchBraiders() {
  const [q, setQ] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [loading, setLoading] = useState(true)
  const [items, setItems] = useState<typeof data>([])
  const [drawer, setDrawer] = useState(false)
  useEffect(() => { const t = setTimeout(() => { setItems(data); setLoading(false) }, 600); return () => clearTimeout(t) }, [])
  const filtered = useMemo(() => {
    return items.filter(d => (
      (!q || d.name.toLowerCase().includes(q.toLowerCase()) || d.specialties.some(s => s.toLowerCase().includes(q.toLowerCase()))) &&
      d.rating >= minRating
    ))
  }, [q, minRating, items])
  return (
    <div className="container">
      <div className="controls">
        <input className="input" placeholder="Search braiders or styles" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="chips">
          {[0,4.5,4.8].map(r => (
            <button key={r} className={`chip ${minRating===r?'active':''}`} onClick={() => setMinRating(r)}><FiFilter /> {r===0?'All ratings':`≥ ${r}`}</button>
          ))}
        </div>
        <button className="btn show-mobile" onClick={() => setDrawer(true)}><FiFilter /> Filters</button>
      </div>
      <div className="two-col">
        <div>
          <div className="section-title">Top braiders near you</div>
          <div className="grid cards">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="thumb skeleton" />
                  <div className="lines">
                    <div className="skeleton skeleton-line wide" />
                    <div className="skeleton skeleton-line mid" />
                    <div className="skeleton skeleton-line short" />
                  </div>
                </div>
              ))
            ) : filtered.map((b) => (
              <div key={b.name} className="card">
                <img src={b.image} alt={b.name} />
                <div className="title">{b.name}</div>
                <div className="meta">
                  <FiStar /> {b.rating} • <FiMapPin /> {b.location}
                </div>
                <div className="muted">{b.specialties.join(' • ')}</div>
                <div className="actions">
                  <button className="btn primary">View profile</button>
                  <button className="btn"><FiMessageCircle /> Message</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hide-mobile">
          <div className="card">
            <div className="title">Filters</div>
            <div className="list">
              <div className="list-item"><span>Style</span><span className="muted">Any</span></div>
              <div className="list-item"><span>Price</span><span className="muted">$50–$200</span></div>
              <div className="list-item"><span>Rating</span><span className="muted">4.5+</span></div>
              <div className="list-item"><span>Availability</span><span className="muted">This week</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className={drawer ? 'drawer-open' : ''}>
        <div className="drawer-backdrop" onClick={() => setDrawer(false)} />
        <aside className="drawer-panel">
          <div className="section-title">Filters</div>
          <div className="list">
            <div className="list-item"><span>Style</span><span className="muted">Any</span></div>
            <div className="list-item"><span>Price</span><span className="muted">$50–$200</span></div>
            <div className="list-item"><span>Rating</span><span className="muted">4.5+</span></div>
            <div className="list-item"><span>Availability</span><span className="muted">This week</span></div>
          </div>
          <div style={{ marginTop: 12 }}>
            <button className="btn primary" onClick={() => setDrawer(false)}>Apply</button>
          </div>
        </aside>
      </div>
    </div>
  )
}
