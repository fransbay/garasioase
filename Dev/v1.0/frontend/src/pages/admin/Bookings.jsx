import { useState, useEffect } from 'react'
import Modal from '../../components/admin/Modal'

export default function AdminBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [detail, setDetail] = useState(null)

  const token = localStorage.getItem('admin_token')
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

  const load = () => {
    fetch('/api/bookings', { headers })
      .then(r => r.json())
      .then(d => setBookings(Array.isArray(d) ? d : []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id, status) => {
    const res = await fetch(`/api/bookings/${id}/status`, { method: 'PATCH', headers, body: JSON.stringify({ status }) })
    if (res.ok) load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Hapus booking ini?')) return
    const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE', headers })
    if (res.ok) load()
  }

  const statusColor = (s) => {
    switch (s) {
      case 'pending': return 'text-yellow-400'
      case 'confirmed': return 'text-blue-400'
      case 'completed': return 'text-green-400'
      case 'cancelled': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  if (loading) return <div className="p-6 text-gray-400">Memuat...</div>

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">Booking</h1>
        <p className="text-gray-400 mt-1">Kelola pemesanan layanan pelanggan</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
              <th className="text-left p-4">Pelanggan</th>
              <th className="text-left p-4">Layanan</th>
              <th className="text-left p-4">Tanggal</th>
              <th className="text-left p-4">Status</th>
              <th className="text-right p-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="p-4">
                  <p className="text-white font-semibold">{b.name}</p>
                  <p className="text-gray-500 text-xs">{b.email}</p>
                </td>
                <td className="p-4 text-gray-400">{b.serviceName || '-'}</td>
                <td className="p-4 text-gray-400">{b.preferredDate} {b.preferredTime}</td>
                <td className="p-4">
                  <span className={`font-semibold ${statusColor(b.status)}`}>{b.status}</span>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => setDetail(b)} className="text-primary hover:text-primary-dark mr-3">Detail</button>
                  <button onClick={() => handleDelete(b.id)} className="text-red-400 hover:text-red-300">Hapus</button>
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr><td colSpan="5" className="p-4 text-center text-gray-500">Belum ada booking</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title="Detail Booking" size="lg">
        {detail && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-gray-400 text-xs uppercase">Nama</p><p className="text-white font-semibold">{detail.name}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Telepon</p><p className="text-white">{detail.phone}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Email</p><p className="text-white">{detail.email}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Layanan</p><p className="text-white">{detail.serviceName}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Kendaraan</p><p className="text-white">{detail.vehicleMake} {detail.vehicleModel} ({detail.licensePlate})</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Tanggal</p><p className="text-white">{detail.preferredDate} {detail.preferredTime}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Status</p><p className={`font-bold ${statusColor(detail.status)}`}>{detail.status}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Dibuat</p><p className="text-white">{detail.createdAt}</p></div>
            </div>
            {detail.notes && (
              <div><p className="text-gray-400 text-xs uppercase">Catatan</p><p className="text-white">{detail.notes}</p></div>
            )}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
              <span className="text-sm text-gray-400 mr-2 self-center">Ubah Status:</span>
              {['pending', 'confirmed', 'completed', 'cancelled'].map(s => (
                <button
                  key={s}
                  onClick={() => { updateStatus(detail.id, s); setDetail(null) }}
                  className={`px-4 py-1 rounded-full text-xs font-bold border transition ${
                    detail.status === s ? 'bg-primary/20 border-primary text-primary' : 'border-white/10 text-gray-400 hover:text-white'
                  }`}
                >{s}</button>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
