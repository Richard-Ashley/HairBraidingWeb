import { NavLink, Route, Routes } from 'react-router-dom'
import BraiderLogin from './Login'
import BraiderProfile from './Profile'
import ServiceManagement from './Services'
import CalendarView from './Calendar'
import EarningsDashboard from './Earnings'
import BraiderMessages from './Messages'

export default function BraiderPortal() {
  return (
    <div className="container">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <NavLink to="/braider" end className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Login</NavLink>
        <NavLink to="/braider/profile" className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Profile</NavLink>
        <NavLink to="/braider/services" className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Services</NavLink>
        <NavLink to="/braider/calendar" className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Calendar</NavLink>
        <NavLink to="/braider/earnings" className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Earnings</NavLink>
        <NavLink to="/braider/messages" className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Messages</NavLink>
      </div>
      <div style={{ marginTop: 12 }}>
        <Routes>
          <Route index element={<BraiderLogin />} />
          <Route path="profile" element={<BraiderProfile />} />
          <Route path="services" element={<ServiceManagement />} />
          <Route path="calendar" element={<CalendarView />} />
          <Route path="earnings" element={<EarningsDashboard />} />
          <Route path="messages" element={<BraiderMessages />} />
        </Routes>
      </div>
    </div>
  )
}
