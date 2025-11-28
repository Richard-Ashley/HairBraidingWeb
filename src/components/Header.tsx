import { NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { FiSearch, FiSun, FiMoon } from 'react-icons/fi'

export default function Header() {
  const [theme, setTheme] = useState<'light'|'dark'>(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('theme') : null
    if (stored === 'dark' || stored === 'light') return stored
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'
  })
  const [q, setQ] = useState('')
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { window.localStorage.setItem('theme', theme) } catch {}
  }, [theme])
  return (
    <header className="app-header">
      <div className="container brand">
        <div className="logo" />
        <div>
          <div className="title">Hair Braiding</div>
          <div className="subtitle">Find braiders • Book styles • Glow up</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiSearch />
            <input className="input" placeholder="Search styles or braiders" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/catalog">Catalog</NavLink>
          <NavLink to="/dashboard">My Appointments</NavLink>
          <NavLink to="/chat">Messages</NavLink>
          <NavLink to="/braider">Braider Portal</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <button className="btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <FiMoon /> : <FiSun />} Theme</button>
        </div>
      </div>
    </header>
  )
}
