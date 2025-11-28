export default function AdminReviews() {
  const reviews = [
    { by: 'Alex', for: 'Glow Braids', status: 'Visible' },
    { by: 'Jamie', for: 'Crowned Styles', status: 'Flagged' }
  ]
  return (
    <div>
      <div className="section-title">Moderate reviews</div>
      <div className="table">
        {reviews.map(r => (
          <div key={r.by+r.for} className="table-row">
            <div className="table-cell">{r.by} → {r.for}</div>
            <div className="table-cell muted">{r.status}</div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'end' }}>
              <button className="btn secondary">Approve</button>
              <button className="btn danger">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
