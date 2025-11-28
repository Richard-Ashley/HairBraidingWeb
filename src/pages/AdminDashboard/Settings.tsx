export default function AdminSettings() {
  return (
    <div>
      <div className="section-title">Settings</div>
      <div className="card">
        <div className="list">
          <div className="list-item"><span>Require review moderation</span><input type="checkbox" defaultChecked /></div>
          <div className="list-item"><span>Enable chat</span><input type="checkbox" defaultChecked /></div>
        </div>
      </div>
    </div>
  )
}
