export default function EarningsDashboard() {
  return (
    <div className="container">
      <div className="section-title">Earnings & Payouts</div>
      <div className="two-col">
        <div className="card">
          <div className="title">This month</div>
          <p className="muted">$1,820 • 18 appointments</p>
        </div>
        <div className="card">
          <div className="title">Pending payout</div>
          <p className="muted">$420 • Next payout Friday</p>
        </div>
      </div>
    </div>
  )
}
