export default function BraiderLogin() {
  return (
    <div className="container">
      <div className="section-title">Braider Login</div>
      <div className="card">
        <div className="list">
          <div className="list-item"><span>Email</span><input placeholder="you@studio.com" /></div>
          <div className="list-item"><span>Password</span><input type="password" placeholder="••••••••" /></div>
        </div>
        <div style={{ marginTop: 10 }}>
          <button className="btn primary">Sign in</button>
        </div>
      </div>
    </div>
  )
}
