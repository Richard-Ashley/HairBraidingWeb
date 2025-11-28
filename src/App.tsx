import Header from './components/Header'
import BottomNav from './components/BottomNav'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import SearchBraiders from './pages/SearchBraiders'
import ServiceCatalog from './pages/ServiceCatalog'
import BookingFlow from './pages/Booking/BookingFlow'
import Chat from './pages/Chat'
import UserDashboard from './pages/UserDashboard'
import BraiderPortal from './pages/BraiderPortal'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  const location = useLocation()
  return (
    <div className="app-shell">
      <Header />
      <main>
        <div key={location.pathname} className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchBraiders />} />
            <Route path="/catalog" element={<ServiceCatalog />} />
            <Route path="/booking" element={<BookingFlow />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/dashboard/*" element={<UserDashboard />} />
            <Route path="/braider/*" element={<BraiderPortal />} />
            <Route path="/admin/*" element={<AdminDashboard />} />
          </Routes>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
