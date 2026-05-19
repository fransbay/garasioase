import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()

  const links = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/services', label: 'Layanan', icon: '🔧' },
    { path: '/admin/bookings', label: 'Booking', icon: '📅' },
    { path: '/admin/memberships', label: 'Member', icon: '👥' },
    { path: '/admin/inquiries', label: 'Pesan Masuk', icon: '✉️' },
    { path: '/admin/media', label: 'Galeri Foto', icon: '🖼️' },
    { path: '/admin/content', label: 'Konten Website', icon: '📝' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    navigate('/admin/login')
  }

  return (
    <aside className="w-64 bg-dark-surface border-r border-white/5 min-h-screen flex flex-col shrink-0">
      <div className="p-6 border-b border-white/5">
        <Link to="/admin" className="flex items-center gap-3">
          <img src="/images/logo.jpeg" alt="GarasiOase" className="h-8 w-8 rounded-full object-cover" />
          <span className="text-lg font-bold">Admin Panel</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition ${
              location.pathname === link.path
                ? 'bg-primary/20 text-primary border border-primary/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <span>{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link to="/" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white transition mb-2">
          ← Lihat Website
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 transition w-full"
        >
          ⚡ Logout
        </button>
      </div>
    </aside>
  )
}
