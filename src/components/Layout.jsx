import { NavLink } from 'react-router-dom'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import CrisisBanner from './CrisisBanner.jsx'

export default function Layout({ children, isOwner, onSignOut }) {
  const online = useOnlineStatus()

  const navLinkClass = ({ isActive }) =>
    `flex-1 text-center py-3 text-sm font-medium rounded-2xl transition-colors ${
      isActive ? 'bg-rose text-white' : 'text-plum/60 hover:bg-rose-pale'
    }`

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto">
      <header className="px-5 pt-6 pb-3 flex items-center justify-between">
        <h1 className="text-lg font-display font-semibold">risa's brain info dump</h1>
        <span
          className={`text-xs px-2 py-1 rounded-full ${online ? 'bg-sage/20 text-sage' : 'bg-coral/20 text-coral'}`}
          title={online ? 'Online — synced' : 'Offline — saving locally until reconnected'}
        >
          {online ? '● online' : '○ offline'}
        </span>
      </header>

      <main className="flex-1 px-5 pb-24">{children}</main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur border-t border-rose-pale px-3 pt-2 pb-3">
        <nav className="flex gap-2 mb-2">
          <NavLink to="/" end className={navLinkClass}>Today</NavLink>
          <NavLink to="/history" className={navLinkClass}>History</NavLink>
          {isOwner && <NavLink to="/morning" className={navLinkClass}>Morning</NavLink>}
          {isOwner && <NavLink to="/evening" className={navLinkClass}>Evening</NavLink>}
        </nav>
        <div className="flex items-center justify-between px-1">
          <CrisisBanner />
          <button onClick={onSignOut} className="text-xs text-plum/40 hover:text-plum/70">sign out</button>
        </div>
      </div>
    </div>
  )
}
