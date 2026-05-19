import { Navigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Sidebar from '../../components/admin/Sidebar'

export default function AdminLayout({ children }) {
  const [authed, setAuthed] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) {
      setAuthed(false)
      return
    }
    fetch('/api/auth/verify', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        if (res.ok) setAuthed(true)
        else { localStorage.removeItem('admin_token'); setAuthed(false) }
      })
      .catch(() => { setAuthed(false) })
  }, [location.pathname])

  if (authed === null) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-gray-400">Memverifikasi...</div>
      </div>
    )
  }

  if (!authed) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="min-h-screen bg-dark flex">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
