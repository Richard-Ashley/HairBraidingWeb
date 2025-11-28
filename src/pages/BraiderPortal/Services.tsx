export default function ServiceManagement() {
  const services = [
    { title: 'Knotless Braids', price: '$120' },
    { title: 'Cornrows', price: '$80' }
  ]
  return (
    <div className="container">
      <div className="section-title">Service management</div>
      <div className="list">
        {services.map(s => (
          <div key={s.title} className="list-item"><span>{s.title}</span><span className="muted">{s.price}</span></div>
        ))}
        <div className="card"><button className="btn">Add service</button></div>
      </div>
    </div>
  )
}
