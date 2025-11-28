import { useState } from 'react'
import { FiSend } from 'react-icons/fi'

export default function Chat() {
  const [threads] = useState([
    { with: 'Braids by Nia', last: 'See you Friday at 11:30!' },
    { with: 'Crowned Styles', last: 'Can you do boho style?' },
  ])
  const [message, setMessage] = useState('')
  return (
    <div className="container">
      <div className="section-title">Messages</div>
      <div className="list">
        {threads.map(t => (
          <div key={t.with} className="list-item"><span>{t.with}</span><span className="muted">{t.last}</span></div>
        ))}
      </div>
      <div style={{ position: 'sticky', bottom: 80, background: 'transparent', marginTop: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <input className="input" placeholder="Type a message" value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="btn primary"><FiSend /> Send</button>
        </div>
      </div>
    </div>
  )
}
