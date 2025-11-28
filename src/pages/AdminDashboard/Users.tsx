export default function AdminUsers() {
  const users = [
    { name: 'Alex Doe', role: 'Client' },
    { name: 'Glow Braids', role: 'Braider' }
  ]
  return (
    <div>
      <div className="section-title">Manage users</div>
      <div className="table">
        {users.map(u => (
          <div key={u.name} className="table-row">
            <div className="table-cell">{u.name}</div>
            <div className="table-cell muted">{u.role}</div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'end' }}>
              <button className="btn secondary">Edit</button>
              <button className="btn danger">Disable</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
