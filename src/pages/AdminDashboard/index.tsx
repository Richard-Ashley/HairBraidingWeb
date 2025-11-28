import { NavLink, Route, Routes } from 'react-router-dom'
import AdminUsers from './Users'
import AdminBraiders from './Braiders'
import AdminReviews from './Reviews'
import AdminAppointments from './Appointments'
import AdminAnalytics from './Analytics'
import AdminSettings from './Settings'

export default function AdminDashboard() {
  return (
    <div className="container">
      <div className="dashboard-grid">
        <aside className="sidebar">
          <div className="title">Admin</div>
          <nav className="nav">
            <NavLink to="/admin/users" className={({ isActive }) => `${isActive ? 'active' : ''}`}>Users</NavLink>
            <NavLink to="/admin/braiders" className={({ isActive }) => `${isActive ? 'active' : ''}`}>Braiders</NavLink>
            <NavLink to="/admin/reviews" className={({ isActive }) => `${isActive ? 'active' : ''}`}>Reviews</NavLink>
            <NavLink to="/admin/appointments" className={({ isActive }) => `${isActive ? 'active' : ''}`}>Appointments</NavLink>
            <NavLink to="/admin/analytics" className={({ isActive }) => `${isActive ? 'active' : ''}`}>Analytics</NavLink>
            <NavLink to="/admin/settings" className={({ isActive }) => `${isActive ? 'active' : ''}`}>Settings</NavLink>
          </nav>
        </aside>
        <section>
          <div className="topbar">
            <div>
              <div className="section-title">Dashboard</div>
              <div className="muted">Control users, content, and platform insights</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn secondary">Export</button>
              <button className="btn primary">New</button>
            </div>
          </div>
          <div style={{ marginTop: 12 }} className="metric-grid">
            <div className="metric accent-pink"><div className="title">Revenue</div><div className="value">$7,420</div></div>
            <div className="metric accent-indigo"><div className="title">Page Views</div><div className="value">60,236</div></div>
            <div className="metric accent-blue"><div className="title">Bounce Rate</div><div className="value">32%</div></div>
            <div className="metric accent-orange"><div className="title">Active Users</div><div className="value">1,284</div></div>
          </div>
          <div style={{ marginTop: 12 }}>
            <Routes>
              <Route path="users" element={<AdminUsers />} />
              <Route path="braiders" element={<AdminBraiders />} />
              <Route path="reviews" element={<AdminReviews />} />
              <Route path="appointments" element={<AdminAppointments />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="settings" element={<AdminSettings />} />
            </Routes>
          </div>
        </section>
      </div>
    </div>
  )
}
