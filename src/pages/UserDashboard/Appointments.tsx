export default function Appointments() {
  const items = [
    { title: 'Knotless Braids', date: 'Fri, 11:30', status: 'Upcoming' },
    { title: 'Cornrows', date: 'Last Tue', status: 'Completed' }
  ]
  return (
    <div>
      <div className="section-title">My appointments</div>
      <div className="list">
        {items.map(i => (
          <div key={i.title+i.date} className="list-item"><span>{i.title}</span><span className="muted">{i.date} • {i.status}</span></div>
        ))}
      </div>
    </div>
  )
}
