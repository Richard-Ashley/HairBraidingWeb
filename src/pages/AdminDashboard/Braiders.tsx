export default function AdminBraiders() {
  const braiders = [
    { name: 'Braids by Nia', status: 'Active' },
    { name: 'Crowned Styles', status: 'Pending' }
  ]
  return (
    <div>
      <div className="section-title">Manage braiders</div>
      <div className="table">
        {braiders.map(b => (
          <div key={b.name} className="table-row">
            <div className="table-cell">{b.name}</div>
            <div className="table-cell muted">{b.status}</div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'end' }}>
              <button className="btn secondary">View</button>
              <button className="btn danger">Suspend</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
