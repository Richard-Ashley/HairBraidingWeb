import AreaChart from '../../components/charts/AreaChart'
import DonutChart from '../../components/charts/DonutChart'

export default function AdminAnalytics() {
  const series = [12, 18, 22, 28, 24, 32, 42, 38, 44, 52, 48, 60]
  return (
    <div>
      <div className="section-title">Analytics</div>
      <div className="two-col">
        <div className="chart-card">
          <div className="chart-title">Bookings trend</div>
          <AreaChart data={series} width={600} height={180} />
          <div className="legend" style={{ marginTop: 8 }}>
            <span className="item"><span className="swatch" style={{ background: '#5b7cff' }} /> Bookings</span>
          </div>
        </div>
        <div className="chart-card" style={{ alignItems: 'center' }}>
          <div className="chart-title">Traffic</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <DonutChart value={62} size={160} thickness={14} />
            <div className="legend">
              <span className="item"><span className="swatch" style={{ background: '#5b7cff' }} /> Direct</span>
              <span className="item"><span className="swatch" style={{ background: '#60a5fa' }} /> Search</span>
              <span className="item"><span className="swatch" style={{ background: '#a78bfa' }} /> Social</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
