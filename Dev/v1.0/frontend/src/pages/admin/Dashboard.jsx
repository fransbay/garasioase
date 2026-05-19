import { useState, useEffect } from 'react'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ services: 0, bookings: 0, memberships: 0, inquiries: 0 })
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('admin_token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    Promise.all([
      fetch('/api/services').then(r => r.json()),
      fetch('/api/bookings', { headers }).then(r => r.json()),
      fetch('/api/memberships', { headers }).then(r => r.json()),
      fetch('/api/inquiries', { headers }).then(r => r.json()),
    ])
      .then(([services, bookings, memberships, inquiries]) => {
        setStats({
          services: Array.isArray(services) ? services.length : 0,
          bookings: Array.isArray(bookings) ? bookings.length : 0,
          memberships: Array.isArray(memberships) ? memberships.length : 0,
          inquiries: Array.isArray(inquiries) ? inquiries.length : 0,
        })
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const cards = [
    { label: 'Total Layanan', value: stats.services, icon: '🔧', color: 'from-blue-500 to-blue-700' },
    { label: 'Total Booking', value: stats.bookings, icon: '📅', color: 'from-green-500 to-green-700' },
    { label: 'Total Member', value: stats.memberships, icon: '👥', color: 'from-purple-500 to-purple-700' },
    { label: 'Pesan Masuk', value: stats.inquiries, icon: '✉️', color: 'from-yellow-500 to-yellow-700' },
  ]

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">Dashboard</h1>
        <p className="text-gray-400 mt-1">Overview data GarasiOase</p>
      </div>

      {loading ? (
        <div className="text-gray-400">Memuat data...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div key={idx} className="card p-6 hover:-translate-y-0">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl">{card.icon}</span>
              </div>
              <p className="text-4xl font-black text-white mb-1">{card.value}</p>
              <p className="text-gray-400 text-sm">{card.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 card p-6">
        <h2 className="text-lg font-bold text-white mb-4">Akses Cepat</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <a href="/admin/services" className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-xl hover:bg-primary/20 transition">
            <span className="text-2xl">🔧</span>
            <span className="text-sm font-bold text-white">Kelola Layanan</span>
          </a>
          <a href="/admin/bookings" className="flex items-center gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl hover:bg-blue-500/20 transition">
            <span className="text-2xl">📅</span>
            <span className="text-sm font-bold text-white">Kelola Booking</span>
          </a>
          <a href="/admin/memberships" className="flex items-center gap-3 p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl hover:bg-purple-500/20 transition">
            <span className="text-2xl">👥</span>
            <span className="text-sm font-bold text-white">Kelola Member</span>
          </a>
          <a href="/admin/inquiries" className="flex items-center gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl hover:bg-yellow-500/20 transition">
            <span className="text-2xl">✉️</span>
            <span className="text-sm font-bold text-white">Lihat Pesan Masuk</span>
          </a>
          <a href="/admin/media" className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl hover:bg-green-500/20 transition">
            <span className="text-2xl">🖼️</span>
            <span className="text-sm font-bold text-white">Galeri Foto</span>
          </a>
          <a href="/admin/content" className="flex items-center gap-3 p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl hover:bg-orange-500/20 transition">
            <span className="text-2xl">📝</span>
            <span className="text-sm font-bold text-white">Edit Konten Website</span>
          </a>
        </div>
      </div>
    </div>
  )
}
