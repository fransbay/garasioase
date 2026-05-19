import { useState, useEffect } from 'react'
import Modal from '../../components/admin/Modal'

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState({ name: '', category: '', shortDescription: '', fullDescription: '', priceFrom: '', priceTo: '', durationMinutes: 60, benefits: '' })

  const token = localStorage.getItem('admin_token')
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

  const load = () => {
    fetch('/api/services')
      .then(r => r.json())
      .then(d => setServices(Array.isArray(d) ? d : []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openAdd = () => {
    setEditItem(null)
    setForm({ name: '', category: '', shortDescription: '', fullDescription: '', priceFrom: '', priceTo: '', durationMinutes: 60, benefits: '' })
    setModalOpen(true)
  }

  const openEdit = (svc) => {
    setEditItem(svc)
    setForm({
      name: svc.name,
      category: svc.category,
      shortDescription: svc.shortDescription || '',
      fullDescription: svc.fullDescription || '',
      priceFrom: svc.priceFrom?.toString() || '',
      priceTo: svc.priceTo?.toString() || '',
      durationMinutes: svc.durationMinutes || 60,
      benefits: svc.benefits || ''
    })
    setModalOpen(true)
  }

  const handleSave = async () => {
    const url = editItem ? `/api/services/${editItem.id}` : '/api/services'
    const method = editItem ? 'PUT' : 'POST'
    const res = await fetch(url, { method, headers, body: JSON.stringify({
      ...form,
      priceFrom: Number(form.priceFrom) || 0,
      priceTo: Number(form.priceTo) || 0,
      durationMinutes: Number(form.durationMinutes) || 60,
    }) })
    if (res.ok) {
      setModalOpen(false)
      load()
    } else {
      const data = await res.json()
      alert(data.error || 'Gagal menyimpan')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Hapus layanan ini?')) return
    const res = await fetch(`/api/services/${id}`, { method: 'DELETE', headers })
    if (res.ok) load()
  }

  if (loading) return <div className="p-6 text-gray-400">Memuat...</div>

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tight">Layanan</h1>
          <p className="text-gray-400 mt-1">Kelola daftar layanan GarasiOase</p>
        </div>
        <button onClick={openAdd} className="btn-primary px-6 py-2 rounded-lg text-sm font-bold">+ Tambah Layanan</button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
              <th className="text-left p-4">Nama</th>
              <th className="text-left p-4">Kategori</th>
              <th className="text-left p-4">Harga</th>
              <th className="text-left p-4">Durasi</th>
              <th className="text-right p-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {services.map(svc => (
              <tr key={svc.id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="p-4 text-white font-semibold">{svc.name}</td>
                <td className="p-4 text-gray-400">{svc.category}</td>
                <td className="p-4 text-primary">Rp {svc.priceFrom?.toLocaleString()} - {svc.priceTo?.toLocaleString()}</td>
                <td className="p-4 text-gray-400">{svc.durationMinutes} menit</td>
                <td className="p-4 text-right">
                  <button onClick={() => openEdit(svc)} className="text-primary hover:text-primary-dark mr-3">Edit</button>
                  <button onClick={() => handleDelete(svc.id)} className="text-red-400 hover:text-red-300">Hapus</button>
                </td>
              </tr>
            ))}
            {services.length === 0 && (
              <tr><td colSpan="5" className="p-4 text-center text-gray-500">Belum ada layanan</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? 'Edit Layanan' : 'Tambah Layanan'} size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Nama Layanan *</label>
              <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Kategori *</label>
              <input type="text" value={form.category} onChange={e => setForm({...form, category: e.target.value})} required className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Deskripsi Singkat</label>
            <input type="text" value={form.shortDescription} onChange={e => setForm({...form, shortDescription: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Deskripsi Lengkap</label>
            <textarea rows="3" value={form.fullDescription} onChange={e => setForm({...form, fullDescription: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Harga Dari (Rp)</label>
              <input type="number" value={form.priceFrom} onChange={e => setForm({...form, priceFrom: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Harga Sampai (Rp)</label>
              <input type="number" value={form.priceTo} onChange={e => setForm({...form, priceTo: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Durasi (menit)</label>
              <input type="number" value={form.durationMinutes} onChange={e => setForm({...form, durationMinutes: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Keuntungan (pisahkan dengan koma)</label>
            <input type="text" value={form.benefits} onChange={e => setForm({...form, benefits: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary" />
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button onClick={() => setModalOpen(false)} className="px-6 py-2 rounded-lg text-gray-400 hover:text-white transition">Batal</button>
            <button onClick={handleSave} className="btn-primary px-6 py-2 rounded-lg text-sm font-bold">Simpan</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
