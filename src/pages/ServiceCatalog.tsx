import { useEffect, useMemo, useState } from 'react'
import { FiTag, FiClock, FiStar } from 'react-icons/fi'

const catalog = [
  { title: 'Knotless Braids', price: '$120', duration: '3h', image: 'https://images.unsplash.com/photo-1606313564200-87dd78fbfa62?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Box Braids', price: '$100', duration: '2.5h', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc0?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Cornrows', price: '$80', duration: '2h', image: 'https://images.unsplash.com/photo-1461800919507-79b16743b257?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Boho Braids', price: '$150', duration: '3.5h', image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1600&auto=format&fit=crop' }
]

export default function ServiceCatalog() {
  const [sort, setSort] = useState<'popular'|'price_asc'|'price_desc'>('popular')
  const [style, setStyle] = useState<string>('All')
  const [loading, setLoading] = useState(true)
  const [itemsRaw, setItemsRaw] = useState<typeof catalog>([])
  useEffect(() => { const t = setTimeout(() => { setItemsRaw(catalog); setLoading(false) }, 600); return () => clearTimeout(t) }, [])
  const items = useMemo(() => {
    let list = [...itemsRaw]
    if (style !== 'All') list = list.filter(i => i.title.toLowerCase().includes(style.toLowerCase()))
    if (sort === 'price_asc') list.sort((a,b) => parseInt(a.price.replace(/\D/g,'')) - parseInt(b.price.replace(/\D/g,'')))
    if (sort === 'price_desc') list.sort((a,b) => parseInt(b.price.replace(/\D/g,'')) - parseInt(a.price.replace(/\D/g,'')))
    return list
  }, [sort, style, itemsRaw])
  return (
    <div className="container">
      <div className="section-title">Service catalog</div>
      <div className="controls">
        <div className="chips">
          {['All','Knotless','Box','Cornrows','Boho'].map(c => (
            <button key={c} className={`chip ${style===c?'active':''}`} onClick={() => setStyle(c)}>{c}</button>
          ))}
        </div>
        <select className="select" value={sort} onChange={(e) => setSort(e.target.value as any)}>
          <option value="popular">Popular</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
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
        ) : items.map((s) => (
          <div key={s.title} className="card">
            <img src={s.image} alt={s.title} />
            <div className="title">{s.title}</div>
            <div className="meta"><span className="pill"><FiTag /> {s.price}</span> <span className="pill"><FiClock /> {s.duration}</span> <span className="pill"><FiStar /> 4.8</span></div>
            <div className="actions">
              <button className="btn primary">Select</button>
              <button className="btn">Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
