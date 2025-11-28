export default function BraiderMessages() {
  const threads = [
    { with: 'Alex Doe', last: 'Looking forward to Friday!' },
    { with: 'Jamie Lee', last: 'Any earlier slot?' }
  ]
  return (
    <div className="container">
      <div className="section-title">Messages</div>
      <div className="list">
        {threads.map(t => (
          <div key={t.with} className="list-item"><span>{t.with}</span><span className="muted">{t.last}</span></div>
        ))}
      </div>
    </div>
  )
}
