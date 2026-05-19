import { useState, useEffect } from 'react'
import Modal from '../../components/admin/Modal'

export default function AdminMemberships() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [detail, setDetail] = useState(null)
  const [editForm, setEditForm] = useState({ plan: '', status: '' })

  const token = localStorage.getItem('admin_token')
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

  const load = () => {
    fetch('/api/memberships', { headers })
      .then(r => r.json())
      .then(d => setMembers(Array.isArray(d) ? d : []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openEdit = (m) => {
    setDetail(m)
    setEditForm({ plan: m.plan, status: m.status })
  }

  const handleSave = async () => {
    const res = await fetch(`/api/memberships/${detail.id}`, { method: 'PATCH', headers, body: JSON.stringify(editForm) })
    if (res.ok) { setDetail(null); load() }
    else { const d = await res.json(); alert(d.error || 'Gagal') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Hapus member ini?')) return
    const res = await fetch(`/api/memberships/${id}`, { method: 'DELETE', headers })
    if (res.ok) load()
  }

  if (loading) return <div className="p-6 text-gray-400">Memuat...</div>

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase tracking-tight">Member</h1>
        <p className="text-gray-400 mt-1">Kelola data keanggotaan</p>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider">
              <th className="text-left p-4">Nama</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Paket</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Tanggal Daftar</th>
              <th className="text-right p-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {members.map(m => (
              <tr key={m.id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="p-4 text-white font-semibold">{m.name}</td>
                <td className="p-4 text-gray-400">{m.email}</td>
                <td className="p-4 text-primary font-semibold">{m.plan}</td>
                <td className="p-4">
                  <span className={`font-semibold ${m.status === 'active' ? 'text-green-400' : 'text-red-400'}`}>{m.status}</span>
                </td>
                <td className="p-4 text-gray-400">{m.joinDate}</td>
                <td className="p-4 text-right">
                  <button onClick={() => openEdit(m)} className="text-primary hover:text-primary-dark mr-3">Edit</button>
                  <button onClick={() => handleDelete(m.id)} className="text-red-400 hover:text-red-300">Hapus</button>
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr><td colSpan="6" className="p-4 text-center text-gray-500">Belum ada member</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title="Edit Member">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Nama</label>
            <p className="text-white">{detail?.name}</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Paket</label>
            <select value={editForm.plan} onChange={e => setEditForm({...editForm, plan: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white focus:outline-none focus:border-primary">
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Status</label>
            <select value={editForm.status} onChange={e => setEditForm({...editForm, status: e.target.value})} className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white focus:outline-none focus:border-primary">
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <button onClick={() => setDetail(null)} className="px-6 py-2 rounded-lg text-gray-400 hover:text-white transition">Batal</button>
            <button onClick={handleSave} className="btn-primary px-6 py-2 rounded-lg text-sm font-bold">Simpan</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
