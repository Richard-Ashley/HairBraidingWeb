export default function AdminAppointments() {
  const appts = [
    { client: 'Alex', braider: 'Glow Braids', date: 'Fri 11:30' },
    { client: 'Jamie', braider: 'Crowned Styles', date: 'Mon 10:00' }
  ]
  return (
    <div>
      <div className="section-title">Appointments</div>
      <div className="table">
        {appts.map(a => (
          <div key={a.client+a.date} className="table-row">
            <div className="table-cell">{a.client} with {a.braider}</div>
            <div className="table-cell muted">{a.date}</div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'end' }}>
              <button className="btn secondary">Reschedule</button>
              <button className="btn danger">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
