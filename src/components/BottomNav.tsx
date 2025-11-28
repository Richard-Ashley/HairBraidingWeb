import { NavLink } from 'react-router-dom'
import { FiHome, FiSearch, FiCalendar, FiMessageCircle, FiUser } from 'react-icons/fi'

export default function BottomNav() {
  const unread = 2
  return (
    <nav className="bottom-nav">
      <div className="tabs">
        <NavLink to="/" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
          <FiHome />
          <span>Home</span>
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
          <FiSearch />
          <span>Search</span>
        </NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
          <FiCalendar />
          <span>Appointments</span>
        </NavLink>
        <NavLink to="/chat" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
          <FiMessageCircle />
          <span>Messages</span>
          {unread ? <span className="badge">{unread}</span> : null}
        </NavLink>
        <NavLink to="/dashboard/profile" className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
          <FiUser />
          <span>Profile</span>
        </NavLink>
      </div>
    </nav>
  )
}
