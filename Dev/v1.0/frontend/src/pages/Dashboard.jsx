import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [email, setEmail] = useState('')
  const [bookings, setBookings] = useState([])
  const [membership, setMembership] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(true)

  const handleSearchBookings = async (e) => {
    e.preventDefault()
    if (!email) return

    setLoading(true)
    try {
      const [bookingsRes, membershipRes] = await Promise.all([
        fetch(`/api/bookings/email/${email}`),
        fetch(`/api/memberships/email/${email}`)
      ])

      const bookingsData = await bookingsRes.json()
      setBookings(Array.isArray(bookingsData) ? bookingsData : [])

      if (membershipRes.ok) {
        const membershipData = await membershipRes.json()
        setMembership(membershipData)
      } else {
        setMembership(null)
      }

      setShowForm(false)
    } catch (error) {
      console.error('Error:', error)
      setBookings([])
      setMembership(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="relative mb-12 rounded-2xl overflow-hidden">
          <img src="/images/photo-1.jpeg" alt="Dashboard" className="w-full h-40 md:h-48 object-cover opacity-20" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">Dashboard</h1>
            <p className="text-gray-400">Lihat riwayat booking dan status keanggotaan Anda.</p>
          </div>
        </div>

        {showForm ? (
          <div className="max-w-md mx-auto card p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Masukkan Email</h2>
            <form onSubmit={handleSearchBookings} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                  placeholder="email@example.com"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 rounded-lg font-bold uppercase disabled:opacity-50"
              >
                {loading ? 'Mencari...' : 'Cari Data'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <button
              onClick={() => {
                setShowForm(true)
                setEmail('')
                setBookings([])
                setMembership(null)
              }}
              className="btn-outline px-6 py-2 rounded-lg text-sm"
            >
              ← Kembali
            </button>

            {/* Membership Status */}
            {membership ? (
              <div className="card p-8 bg-gradient-to-r from-primary to-orange-500/10">
                <h3 className="text-2xl font-bold text-white mb-4">Status Keanggotaan</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-gray-400 text-sm">Nama</p>
                    <p className="font-bold text-white">{membership.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Paket</p>
                    <p className="font-bold text-primary text-lg">{membership.plan}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <p className="font-bold text-green-400">{membership.status}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Sejak</p>
                    <p className="font-bold text-white text-sm">
                      {new Date(membership.joinDate).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card p-8 border-2 border-dashed border-orange-500/30">
                <p className="text-gray-400 text-center">Anda belum terdaftar sebagai member.</p>
                <div className="text-center mt-4">
                  <a href="/membership" className="btn-primary px-6 py-2 rounded-lg inline-block">
                    Daftar Member
                  </a>
                </div>
              </div>
            )}

            {/* Booking History */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Riwayat Booking</h3>

              {bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.map(booking => (
                    <div key={booking.id} className="card p-6">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-gray-500 text-xs uppercase">Layanan</p>
                          <p className="font-bold text-white">{booking.serviceName}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs uppercase">Tanggal</p>
                          <p className="font-bold text-white">{booking.preferredDate}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs uppercase">Waktu</p>
                          <p className="font-bold text-white">{booking.preferredTime}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs uppercase">Status</p>
                          <p className={`font-bold ${
                            booking.status === 'pending' ? 'text-yellow-400' :
                            booking.status === 'confirmed' ? 'text-green-400' :
                            'text-gray-400'
                          }`}>
                            {booking.status}
                          </p>
                        </div>
                      </div>

                      {booking.notes && (
                        <div className="border-t border-white/10 pt-4">
                          <p className="text-gray-500 text-xs uppercase mb-1">Catatan</p>
                          <p className="text-gray-400 text-sm">{booking.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card p-8 text-center border-2 border-dashed border-white/10">
                  <p className="text-gray-400 mb-4">Belum ada booking untuk email ini.</p>
                  <a href="/booking" className="btn-primary px-6 py-2 rounded-lg inline-block">
                    Buat Booking Baru
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
