import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function Booking() {
  const [searchParams] = useSearchParams()
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleMake: '',
    vehicleModel: '',
    licensePlate: '',
    serviceId: searchParams.get('serviceId') || '',
    preferredDate: '',
    preferredTime: '09:00',
    notes: ''
  })

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error('Error:', err))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 5000)
        setFormData({
          name: '',
          phone: '',
          email: '',
          vehicleMake: '',
          vehicleModel: '',
          licensePlate: '',
          serviceId: '',
          preferredDate: '',
          preferredTime: '09:00',
          notes: ''
        })
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-2xl mx-auto">
        <div className="relative mb-12 rounded-2xl overflow-hidden">
          <img src="/images/photo-4.jpeg" alt="Booking" className="w-full h-40 md:h-48 object-cover opacity-20" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">Booking Layanan</h1>
            <p className="text-gray-400">Isi form di bawah untuk mengajukan pemesanan service.</p>
          </div>
        </div>

        {submitted && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400">
            ✓ Booking berhasil dikirim! Kami akan menghubungi Anda segera.
          </div>
        )}

        <form onSubmit={handleSubmit} className="card p-8 space-y-6">
          {/* Customer Info */}
          <div className="pb-6 border-b border-white/10">
            <h2 className="text-lg font-bold text-white mb-4">Data Pribadi</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Nama Lengkap *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                  placeholder="Nama Anda"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">No. Telepon *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                    placeholder="08xx-xxxx-xxxx"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Info */}
          <div className="pb-6 border-b border-white/10">
            <h2 className="text-lg font-bold text-white mb-4">Data Kendaraan</h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Merek</label>
                  <input
                    type="text"
                    name="vehicleMake"
                    value={formData.vehicleMake}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                    placeholder="Toyota"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Model</label>
                  <input
                    type="text"
                    name="vehicleModel"
                    value={formData.vehicleModel}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                    placeholder="Avanza"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">No. Polisi *</label>
                  <input
                    type="text"
                    name="licensePlate"
                    value={formData.licensePlate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                    placeholder="B 1234 ABC"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Service Selection */}
          <div className="pb-6 border-b border-white/10">
            <h2 className="text-lg font-bold text-white mb-4">Layanan</h2>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Pilih Layanan *</label>
              <select
                name="serviceId"
                value={formData.serviceId}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white focus:outline-none focus:border-primary"
              >
                <option value="">-- Pilih Layanan --</option>
                {services.map(service => (
                  <option key={service.id} value={service.id}>
                    {service.name} - Rp {service.priceFrom?.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Schedule */}
          <div className="pb-6 border-b border-white/10">
            <h2 className="text-lg font-bold text-white mb-4">Jadwal</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Tanggal Preferensi *</label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  min={getTodayDate()}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Waktu Preferensi</label>
                <select
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white focus:outline-none focus:border-primary"
                >
                  <option value="09:00">09:00 - Pagi</option>
                  <option value="12:00">12:00 - Siang</option>
                  <option value="15:00">15:00 - Sore</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Catatan Tambahan</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
              placeholder="Jelaskan keluhan atau informasi tambahan tentang kendaraan Anda..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 rounded-lg font-bold uppercase disabled:opacity-50"
          >
            {loading ? 'Mengirim...' : 'Kirim Booking'}
          </button>
        </form>

        <div className="mt-12 p-6 bg-dark-surface rounded-lg border border-white/10">
          <p className="text-gray-400 text-sm mb-4">
            💡 <span className="font-semibold">Tip:</span> Anda juga bisa menghubungi kami langsung via WhatsApp untuk konfirmasi lebih cepat.
          </p>
          <a
            href="https://wa.me/6285780059864"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block px-6 py-2 text-sm"
          >
            Chat WhatsApp Sekarang
          </a>
        </div>
      </div>
    </div>
  )
}
