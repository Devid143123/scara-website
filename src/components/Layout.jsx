import { Outlet, NavLink, Link } from 'react-router-dom'
import { useState } from 'react'

const nav = [
  { to: '/',        label: 'Home' },
  { to: '/robot',   label: 'The Robot' },
  { to: '/demo',    label: 'Demo' },
  { to: '/team',    label: 'Team' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen flex flex-col">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center font-bold text-white text-sm">S</div>
            <span className="font-extrabold tracking-tight text-lg">SCARA<span className="text-primary-500">EDU</span></span>
          </Link>

          {/* desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {nav.map(n => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'}
                className={({isActive}) =>
                  `text-sm font-semibold transition-colors ${isActive ? 'text-primary-500' : 'text-dark-700 hover:text-primary-500'}`
                }>
                {n.label}
              </NavLink>
            ))}
            <a href="https://github.com/Devid143123/scara-vision-thesis" target="_blank" rel="noreferrer"
               className="btn-primary !py-2 !px-4 text-sm">
              GitHub →
            </a>
          </nav>

          {/* mobile burger */}
          <button onClick={() => setOpen(!open)} aria-label="menu"
                  className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6"  x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>

        {/* mobile drawer */}
        {open && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
              {nav.map(n => (
                <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={() => setOpen(false)}
                  className={({isActive}) => `text-sm font-semibold py-2 ${isActive ? 'text-primary-500' : 'text-dark-700'}`}>
                  {n.label}
                </NavLink>
              ))}
              <a href="https://github.com/Devid143123/scara-vision-thesis" target="_blank" rel="noreferrer"
                 className="btn-primary !py-2 text-sm w-full justify-center">GitHub →</a>
            </div>
          </div>
        )}
      </header>

      {/* PAGE */}
      <main className="flex-grow"><Outlet /></main>

      {/* FOOTER */}
      <footer className="bg-dark-900 text-gray-400 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary-500 flex items-center justify-center font-bold text-white text-sm">S</div>
              <span className="font-extrabold tracking-tight text-white">SCARA<span className="text-primary-500">EDU</span></span>
            </div>
            <p className="text-sm leading-relaxed">An open-source educational robot for learning vision-guided pick-and-place with ROS 2.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Project</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/robot" className="hover:text-primary-500">The Robot</Link></li>
              <li><Link to="/demo" className="hover:text-primary-500">Demo</Link></li>
              <li><Link to="/team" className="hover:text-primary-500">Team</Link></li>
              <li><a href="https://github.com/Devid143123/scara-vision-thesis" target="_blank" rel="noreferrer" className="hover:text-primary-500">GitHub Repository</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Built at</h4>
            <p className="text-sm leading-relaxed">Institute of Technology of Cambodia (ITC)<br/>Phnom Penh, Cambodia</p>
            <p className="text-sm mt-3">Bachelor Thesis 2026</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 mt-8 border-t border-dark-700 text-xs text-center text-gray-500">
          MIT Licensed · © 2026 SARIN Chandevid &amp; SAR Seihak Reach
        </div>
      </footer>
    </div>
  )
}
