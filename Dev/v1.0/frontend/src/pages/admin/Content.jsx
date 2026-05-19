import { useState, useEffect } from 'react'

export default function AdminContent() {
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState('hero')

  const token = localStorage.getItem('admin_token')
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }

  useEffect(() => {
    fetch('/api/content')
      .then(r => r.json())
      .then(d => setContent(Array.isArray(d) ? d : []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const getSection = (section) => content.filter(c => c.section === section)

  const setValue = (id, value) => {
    setContent(prev => prev.map(c => c.id === id ? { ...c, value } : c))
  }

  const handleSave = async () => {
    setSaving(true)
    setMessage('')
    const items = content.map(c => ({ id: c.id, section: c.section, key: c.key, value: c.value }))
    const res = await fetch('/api/content', { method: 'PUT', headers, body: JSON.stringify({ items }) })
    if (res.ok) {
      setMessage('Konten berhasil disimpan!')
      setTimeout(() => setMessage(''), 3000)
    } else {
      setMessage('Gagal menyimpan konten')
    }
    setSaving(false)
  }

  const tabs = [
    { id: 'hero', label: 'Hero / Beranda' },
    { id: 'about', label: 'Tentang Kami' },
    { id: 'benefits', label: 'Keunggulan' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Kontak' },
  ]

  const renderFields = (section) => {
    const items = getSection(section)
    return items.map(item => (
      <div key={item.id} className="mb-4">
        <label className="block text-sm font-semibold text-white mb-2">{item.key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</label>
        {item.key.includes('_text') || item.key.includes('_desc') || item.key.includes('_a') ? (
          <textarea
            rows="4"
            value={item.value || ''}
            onChange={e => setValue(item.id, e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
          />
        ) : (
          <input
            type="text"
            value={item.value || ''}
            onChange={e => setValue(item.id, e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-dark border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
          />
        )}
      </div>
    ))
  }

  if (loading) return <div className="p-6 text-gray-400">Memuat...</div>

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tight">Konten Website</h1>
          <p className="text-gray-400 mt-1">Edit teks dan konten website tanpa coding</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary px-6 py-2 rounded-lg text-sm font-bold disabled:opacity-50">
          {saving ? 'Menyimpan...' : 'Simpan Semua'}
        </button>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-lg border ${message.includes('berhasil') ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-red-500/20 border-red-500 text-red-400'}`}>
          {message}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition ${
              activeTab === tab.id ? 'bg-primary text-white' : 'bg-dark-surface text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card p-6">
        {renderFields(activeTab)}
        {getSection(activeTab).length === 0 && (
          <p className="text-gray-500 text-center py-8">Tidak ada konten untuk bagian ini</p>
        )}
      </div>
    </div>
  )
}
