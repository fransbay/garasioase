import { useState, useEffect } from 'react'
import ServiceCard from '../components/ServiceCard'

export default function Services() {
  const [services, setServices] = useState([])
  const [filteredServices, setFilteredServices] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Semua')

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => {
        setServices(data)
        setFilteredServices(data)
      })
      .catch(err => console.error('Error:', err))
  }, [])

  useEffect(() => {
    if (selectedCategory === 'Semua') {
      setFilteredServices(services)
    } else {
      setFilteredServices(services.filter(s => s.category === selectedCategory))
    }
  }, [selectedCategory, services])

  const categories = ['Semua', ...new Set(services.map(s => s.category))]

  const handleBook = (service) => {
    window.location.href = `/booking?serviceId=${service.id}&serviceName=${encodeURIComponent(service.name)}`
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="relative mb-16 rounded-2xl overflow-hidden">
          <img src="/images/photo-2.jpeg" alt="GarasiOase" className="w-full h-48 md:h-64 object-cover opacity-30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-primary font-bold tracking-[4px] uppercase text-xs mb-2 block">Katalog Lengkap</span>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4">Layanan Kami</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto px-4">Jelajahi semua layanan spesialisasi kaki-kaki dan suspensi kami.</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map(service => (
              <ServiceCard key={service.id} service={service} onBook={handleBook} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-16">Tidak ada layanan yang tersedia</div>
        )}
      </div>
    </div>
  )
}
