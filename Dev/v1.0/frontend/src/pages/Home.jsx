import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import ServiceCard from '../components/ServiceCard'

const backgroundImages = [
  '/images/Servis Kaki-Kaki-1.jpeg',
  '/images/Servis Kaki-Kaki-3.jpeg',
  '/images/Servis Kaki-Kaki-5.jpeg',
]

export default function Home() {
  const [services, setServices] = useState([])
  const [currentBg, setCurrentBg] = useState(0)

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setServices(data.slice(0, 3)))
      .catch(err => console.error('Error:', err))
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg(prev => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleBook = (service) => {
    window.location.href = `/booking?serviceId=${service.id}&serviceName=${encodeURIComponent(service.name)}`
  }

  return (
    <div className="bg-dark">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 flex items-center min-h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((img, idx) => (
            <img key={img} src={img} alt="GarasiOase"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                idx === currentBg ? 'opacity-30' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-dark/60"></div>
        </div>
        <div className="relative z-10 max-w-3xl">
          <span className="inline-block py-2 px-4 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6 tracking-widest uppercase border border-primary">
            Spesialis Kaki-Kaki Tangerang Selatan
          </span>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 uppercase tracking-tighter">
            Ahlinya <br />
            <span className="text-gradient">Suspensi & <br />Kaki-Kaki</span> Mobil!
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed">
            Mobil bunyi gladak-gluduk? Setir bergetar atau limbung? Kami berikan diagnosa akurat, transparan, dan pengerjaan cepat agar kenyamanan mobil Anda kembali seperti baru.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/booking" className="btn-primary px-8 py-4 rounded-xl text-sm tracking-wider flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z" />
              </svg>
              Konsultasi Gratis
            </Link>
            <Link to="/services" className="px-8 py-4 rounded-xl font-bold border border-white/20 hover:bg-white/10 transition text-sm tracking-wider uppercase text-white">
              Lihat Layanan
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 px-6 md:px-12 bg-dark-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-[4px] uppercase text-xs mb-2 block">Layanan Unggulan</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Solusi Kaki-Kaki Terbaik</h2>
          </div>

          {services.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {services.map(service => (
                <ServiceCard key={service.id} service={service} onBook={handleBook} />
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-400">Loading services...</div>
          )}

          <div className="text-center">
            <Link to="/services" className="btn-primary px-8 py-4 rounded-xl inline-block">
              Lihat Semua Layanan
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Mengapa Pilih GarasiOase?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: '⚙️', title: 'Profesional', desc: 'Mekanik tersertifikasi dan berpengalaman' },
              { icon: '💰', title: 'Transparan', desc: 'Harga jelas tanpa biaya tersembunyi' },
              { icon: '⚡', title: 'Cepat', desc: 'Pengerjaan efisien dengan teknologi terkini' },
              { icon: '✓', title: 'Garansi', desc: 'Garansi spare part dan hasil kerja' },
            ].map((benefit, idx) => (
              <div key={idx} className="card p-8 text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-6 md:px-12 bg-dark-surface">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-[4px] uppercase text-xs mb-2 block">Galeri</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Kenali GarasiOase</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card overflow-hidden group">
              <img src="/images/photo-2.jpeg" alt="GarasiOase" className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="card overflow-hidden group">
              <img src="/images/photo-3.jpeg" alt="GarasiOase" className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="card overflow-hidden group">
              <img src="/images/photo-4.jpeg" alt="GarasiOase" className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="card overflow-hidden group md:col-span-2">
              <img src="/images/photo-5.jpeg" alt="GarasiOase" className="w-full h-64 object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="card overflow-hidden group">
              <div className="w-full h-64 flex items-center justify-center bg-dark-surface p-6">
                <div className="text-center">
                  <img src="/images/logo.jpeg" alt="GarasiOase Logo" className="w-32 h-32 object-contain mx-auto mb-4 rounded-full" />
                  <p className="text-primary font-bold uppercase tracking-wider text-sm">GarasiOase</p>
                  <p className="text-gray-400 text-xs">Spesialis Kaki-Kaki Mobil</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Teaser */}
      <section className="py-24 px-6 md:px-12 bg-gradient-to-r from-primary to-orange-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6">Bergabunglah dengan Member GarasiOase</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">Dapatkan diskon hingga 25%, prioritas booking, dan penawaran eksklusif khusus member.</p>
          <Link to="/membership" className="btn-primary px-8 py-4 rounded-xl inline-block">
            Daftar Member Sekarang
          </Link>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Pertanyaan Umum</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: 'Berapa lama waktu service?', a: 'Tergantung jenis servis. Rata-rata 1-2 jam untuk inspeksi dan servis rutin.' },
              { q: 'Apakah garansi diberikan?', a: 'Ya, kami memberikan garansi untuk spare part dan hasil pekerjaan kami.' },
              { q: 'Bagaimana cara booking?', a: 'Anda bisa booking melalui aplikasi ini atau hubungi WhatsApp kami.' },
            ].map((faq, idx) => (
              <div key={idx} className="card p-6">
                <h3 className="text-white font-bold mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
