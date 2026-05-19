import { useState, useEffect, useRef } from 'react'
import Modal from '../../components/admin/Modal'

export default function AdminMedia() {
  const [media, setMedia] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const fileInput = useRef(null)
  const [preview, setPreview] = useState(null)

  const token = localStorage.getItem('admin_token')
  const headers = (method) => ({ Authorization: `Bearer ${token}`, ...(method !== 'GET' ? {} : {}) })

  const load = () => {
    fetch('/api/media', { headers: headers('GET') })
      .then(r => r.json())
      .then(d => setMedia(Array.isArray(d) ? d : []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleUpload = async (e) => {
    const files = e.target.files
    if (!files.length) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', files[0])
    formData.append('section', 'general')

    const res = await fetch('/api/media', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    })

    if (res.ok) {
      load()
    } else {
      const data = await res.json()
      alert(data.error || 'Upload gagal')
    }
    setUploading(false)
    fileInput.current.value = ''
  }

  const handleDelete = async (id) => {
    if (!confirm('Hapus file ini?')) return
    const res = await fetch(`/api/media/${id}`, { method: 'DELETE', headers: headers('DELETE') })
    if (res.ok) load()
  }

  if (loading) return <div className="p-6 text-gray-400">Memuat...</div>

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tight">Galeri Foto</h1>
          <p className="text-gray-400 mt-1">Upload dan kelola gambar website</p>
        </div>
        <label className="btn-primary px-6 py-2 rounded-lg text-sm font-bold cursor-pointer">
          {uploading ? 'Mengupload...' : '+ Upload Gambar'}
          <input ref={fileInput} type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
        </label>
      </div>

      {media.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-4">🖼️</p>
          <p className="text-gray-400">Belum ada gambar. Klik "Upload Gambar" untuk menambah.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.map(item => (
            <div key={item.id} className="card overflow-hidden group">
              <div className="relative aspect-square">
                <img
                  src={`/images/uploads/${item.filename}`}
                  alt={item.alt || item.originalName}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setPreview(item)}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button onClick={() => handleDelete(item.id)} className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-bold">Hapus</button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs text-gray-400 truncate">{item.originalName}</p>
                <p className="text-xs text-gray-500">{item.section}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={!!preview} onClose={() => setPreview(null)} title="Preview Gambar" size="lg">
        {preview && (
          <div>
            <img src={`/images/uploads/${preview.filename}`} alt={preview.originalName} className="w-full rounded-lg mb-4" />
            <p className="text-white font-semibold">{preview.originalName}</p>
            {preview.caption && <p className="text-gray-400 text-sm mt-1">{preview.caption}</p>}
          </div>
        )}
      </Modal>
    </div>
  )
}
