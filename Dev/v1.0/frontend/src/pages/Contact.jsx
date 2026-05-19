import { useState } from 'react'

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    sourcePage: 'contact'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/inquiries', {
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
          message: '',
          sourcePage: 'contact'
        })
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="relative mb-16 rounded-2xl overflow-hidden">
          <img src="/images/photo-3.jpeg" alt="Kontak" className="w-full h-48 md:h-64 object-cover opacity-20" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4">Hubungi Kami</h1>
            <p className="text-gray-400 text-lg">Kami siap menjawab pertanyaan Anda tentang layanan GarasiOase.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Informasi Kontak</h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="text-2xl">📍</div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Alamat</h4>
                    <p className="text-gray-400">Tangerang Selatan, Banten, Indonesia</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-2xl">📞</div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Telepon</h4>
                    <p className="text-gray-400">0857-8005-9864</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-2xl">💬</div>
                  <div>
                    <h4 className="font-bold text-white mb-1">WhatsApp</h4>
                    <a
                      href="https://wa.me/6285780059864"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Chat langsung di WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="text-2xl">⏰</div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Jam Operasional</h4>
                    <p className="text-gray-400">Senin - Jumat: 08:00 - 17:00</p>
                    <p className="text-gray-400">Sabtu: 08:00 - 14:00</p>
                    <p className="text-gray-400">Minggu: Libur</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card overflow-hidden h-80 relative">
              <img src="/images/photo-1.jpeg" alt="GarasiOase" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center bg-dark/60 p-4 rounded-lg backdrop-blur-sm">
                  <div className="text-4xl mb-2">📍</div>
                  <p className="text-white font-bold">Tangerang Selatan, Banten</p>
                  <p className="text-gray-300 text-sm">Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="card p-8 space-y-6">
              <h3 className="text-2xl font-bold text-white">Kirim Pesan</h3>

              {submitted && (
                <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400">
                  ✓ Pesan berhasil dikirim! Terima kasih, kami akan segera menghubungi Anda.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Nama *</label>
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

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Pesan *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                    placeholder="Tuliskan pertanyaan atau pesan Anda di sini..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-3 rounded-lg font-bold uppercase disabled:opacity-50"
                >
                  {loading ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
