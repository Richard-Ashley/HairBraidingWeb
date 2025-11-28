import { NavLink, Outlet, Route, Routes } from 'react-router-dom'
import Appointments from './Appointments'
import Reviews from './Reviews'
import Profile from './Profile'

export default function UserDashboard() {
  return (
    <div className="container">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <NavLink to="/dashboard" end className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Appointments</NavLink>
        <NavLink to="/dashboard/reviews" className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Reviews</NavLink>
        <NavLink to="/dashboard/profile" className={({ isActive }) => `btn ${isActive ? 'primary' : ''}`}>Profile</NavLink>
      </div>
      <div style={{ marginTop: 12 }}>
        <Routes>
          <Route index element={<Appointments />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="profile" element={<Profile />} />
        </Routes>
        <Outlet />
      </div>
    </div>
  )
}
