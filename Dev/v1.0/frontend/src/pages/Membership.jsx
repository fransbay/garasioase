import { useState, useEffect } from 'react'

export default function Membership() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleMake: '',
    vehicleModel: '',
    licensePlate: '',
    plan: 'Silver'
  })

  const plans = [
    {
      name: 'Silver',
      price: 'Rp 500.000/tahun',
      benefits: ['Diskon 15% untuk semua layanan', 'Priority booking', 'Free konsultasi gratis']
    },
    {
      name: 'Gold',
      price: 'Rp 1.000.000/tahun',
      benefits: ['Diskon 20% untuk semua layanan', 'Priority booking', 'Check-up gratis 2x/tahun', 'Hadiah ulang tahun']
    },
    {
      name: 'Platinum',
      price: 'Rp 2.000.000/tahun',
      benefits: ['Diskon 25% untuk semua layanan', 'VIP priority booking', 'Check-up gratis 4x/tahun', 'Bonus spare part', 'Personal mechanic']
    }
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/memberships', {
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
          plan: 'Silver'
        })
      } else {
        alert('Terjadi kesalahan. Mungkin email sudah terdaftar.')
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
        {/* Header */}
        <div className="relative mb-16 rounded-2xl overflow-hidden">
          <img src="/images/photo-5.jpeg" alt="Membership" className="w-full h-48 md:h-64 object-cover opacity-20" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4">Program Keanggotaan</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto px-4">Jadilah member GarasiOase dan nikmati berbagai keuntungan eksklusif dengan harga spesial.</p>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`card p-8 relative ${idx === 1 ? 'ring-2 ring-primary' : ''}`}
            >
              {idx === 1 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold">
                  PALING POPULER
                </div>
              )}

              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-primary font-bold text-lg mb-6">{plan.price}</p>

              <ul className="space-y-3 mb-8">
                {plan.benefits.map((benefit, bidx) => (
                  <li key={bidx} className="flex items-start gap-3 text-gray-400 text-sm">
                    <span className="text-primary mt-1">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  setFormData(prev => ({ ...prev, plan: plan.name }))
                  document.getElementById('registration-form').scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary w-full py-2 rounded-lg text-sm"
              >
                Pilih Paket
              </button>
            </div>
          ))}
        </div>

        {/* Registration Form */}
        <div id="registration-form" className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black uppercase tracking-tight mb-4">Daftar Sekarang</h2>
            <p className="text-gray-400">Isi form di bawah untuk mendaftar sebagai member.</p>
          </div>

          {submitted && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400">
              ✓ Pendaftaran berhasil! Terima kasih telah menjadi member GarasiOase.
            </div>
          )}

          <form onSubmit={handleSubmit} className="card p-8 space-y-6">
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Merek Kendaraan</label>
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
                  <label className="block text-sm font-semibold text-white mb-2">No. Polisi</label>
                  <input
                    type="text"
                    name="licensePlate"
                    value={formData.licensePlate}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                    placeholder="B 1234 ABC"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-white mb-2">Paket Membership *</label>
                <select
                  name="plan"
                  value={formData.plan}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-dark-surface border border-white/10 text-white focus:outline-none focus:border-primary"
                >
                  <option value="Silver">Silver - Rp 500.000/tahun</option>
                  <option value="Gold">Gold - Rp 1.000.000/tahun</option>
                  <option value="Platinum">Platinum - Rp 2.000.000/tahun</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 rounded-lg font-bold uppercase disabled:opacity-50"
            >
              {loading ? 'Mendaftar...' : 'Daftar Member'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
