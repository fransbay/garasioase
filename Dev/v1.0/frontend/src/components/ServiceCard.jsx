export default function ServiceCard({ service, onBook }) {
  return (
    <div className="card overflow-hidden">
      {service.image ? (
        <div className="relative h-48 overflow-hidden">
          <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent"></div>
          <span className="absolute bottom-3 left-3 text-xs font-bold uppercase tracking-wider bg-primary/90 text-white px-3 py-1 rounded-full">
            {service.category}
          </span>
        </div>
      ) : (
        <div className="flex items-center justify-center h-32 bg-dark-surface border-b border-white/5">
          <span className="text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/30">
            {service.category}
          </span>
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3">{service.name}</h3>
        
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
        
        <div className="flex justify-between items-end gap-2">
          <div>
            <p className="text-xs text-gray-500">Durasi: {service.durationMinutes} menit</p>
            <p className="text-lg font-bold text-primary">
              Rp {service.priceFrom?.toLocaleString()} - {service.priceTo?.toLocaleString()}
            </p>
          </div>
          <button
            onClick={() => onBook(service)}
            className="btn-primary px-4 py-2 text-sm shrink-0"
          >
            Book
          </button>
        </div>
      </div>
    </div>
  )
}
