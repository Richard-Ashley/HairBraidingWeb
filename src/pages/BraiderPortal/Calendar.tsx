export default function CalendarView() {
  const appts = [
    { date: 'Mon 10:00', client: 'Alex Doe', service: 'Cornrows' },
    { date: 'Fri 11:30', client: 'Jamie Lee', service: 'Knotless Braids' }
  ]
  return (
    <div className="container">
      <div className="section-title">Calendar</div>
      <div className="list">
        {appts.map(a => (
          <div key={a.date+a.client} className="list-item"><span>{a.date}</span><span className="muted">{a.client} • {a.service}</span></div>
        ))}
      </div>
    </div>
  )
}
