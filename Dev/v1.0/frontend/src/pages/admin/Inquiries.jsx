import { useState, useEffect } from 'react'
import Modal from '../../components/admin/Modal'

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [detail, setDetail] = useState(null)

  const token = localStorage.getItem('admin_token')
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

  const load = () => {
    fetch('/api/inquiries', { headers })
      .then(r => r.json())
      .then(d => setInquiries(Array.isArray(d) ? d : []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const markRead = async (id) => {
    await fetch(`/api/inquiries/${id}/read`, { method: 'PATCH', headers })
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Hapus pesan ini?')) return
    await fetch(`/api/inquiries/${id}`, { method: 'DELETE', headers })
    load()
  }

  const openDetail = (inq) => {
    setDetail(inq)
    if (!inq.isRead) markRead(inq.id)
  }

  if (loading) return <div className="p-6 text-gray-400">Memuat...</div>

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">Pesan Masuk</h1>
        <p className="text-gray-400 mt-1">Pertanyaan dan pesan dari pelanggan</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Nama</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Pesan</th>
              <th className="text-left p-4">Tanggal</th>
              <th className="text-right p-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.map(inq => (
              <tr key={inq.id} className={`border-b border-white/5 hover:bg-white/5 transition ${!inq.isRead ? 'bg-primary/5' : ''}`}>
                <td className="p-4">
                  <span className={`inline-block w-2 h-2 rounded-full ${inq.isRead ? 'bg-gray-600' : 'bg-primary'}`}></span>
                </td>
                <td className="p-4">
                  <p className={`font-semibold ${!inq.isRead ? 'text-white' : 'text-gray-400'}`}>{inq.name}</p>
                </td>
                <td className="p-4 text-gray-400">{inq.email}</td>
                <td className="p-4 text-gray-400 truncate max-w-[200px]">{inq.message}</td>
                <td className="p-4 text-gray-400 text-xs">{inq.submittedAt}</td>
                <td className="p-4 text-right">
                  <button onClick={() => openDetail(inq)} className="text-primary hover:text-primary-dark mr-3">Baca</button>
                  <button onClick={() => handleDelete(inq.id)} className="text-red-400 hover:text-red-300">Hapus</button>
                </td>
              </tr>
            ))}
            {inquiries.length === 0 && (
              <tr><td colSpan="6" className="p-4 text-center text-gray-500">Belum ada pesan masuk</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title="Pesan dari Pelanggan" size="lg">
        {detail && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-gray-400 text-xs uppercase">Nama</p><p className="text-white font-semibold">{detail.name}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Telepon</p><p className="text-white">{detail.phone}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Email</p><p className="text-white">{detail.email}</p></div>
              <div><p className="text-gray-400 text-xs uppercase">Halaman</p><p className="text-white">{detail.sourcePage}</p></div>
              <div className="col-span-2"><p className="text-gray-400 text-xs uppercase">Tanggal</p><p className="text-white">{detail.submittedAt}</p></div>
            </div>
            <div className="pt-4 border-t border-white/5">
              <p className="text-gray-400 text-xs uppercase mb-2">Pesan</p>
              <p className="text-white bg-dark p-4 rounded-lg leading-relaxed">{detail.message}</p>
            </div>
            <div className="flex justify-end gap-4 pt-4">
              <a href={`https://wa.me/62${detail.phone.replace(/\D/g,'')}`} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-2 rounded-lg text-sm font-bold">
                Balas via WhatsApp
              </a>
              <button onClick={() => setDetail(null)} className="px-6 py-2 rounded-lg text-gray-400 hover:text-white transition">Tutup</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
