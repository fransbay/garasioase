export default function ServiceCard({ service, onBook }) {
  return (
    <div className="card p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{service.category}</p>
          <h3 className="text-xl font-bold text-white">{service.name}</h3>
        </div>
      </div>
      
      <p className="text-gray-400 text-sm mb-4">{service.shortDescription}</p>
      
      {service.benefits && (
        <div className="mb-4 pb-4 border-b border-white/10">
          <p className="text-xs font-bold text-primary mb-2">Keuntungan:</p>
          <ul className="text-xs text-gray-400 space-y-1">
            {service.benefits.split(',').map((benefit, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                {benefit.trim()}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-500">Durasi: {service.durationMinutes} menit</p>
          <p className="text-lg font-bold text-primary">
            Rp {service.priceFrom?.toLocaleString()} - {service.priceTo?.toLocaleString()}
          </p>
        </div>
        <button
          onClick={() => onBook(service)}
          className="btn-primary px-4 py-2 text-sm"
        >
          Book
        </button>
      </div>
    </div>
  )
}
