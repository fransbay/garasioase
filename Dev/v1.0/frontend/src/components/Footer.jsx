import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-surface border-t border-white/5 py-12 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/images/logo.jpeg" alt="GarasiOase" className="h-10 w-10 rounded-full object-cover" />
            <h3 className="text-lg font-bold text-white">GarasiOase</h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">Bengkel spesialis kaki-kaki dan suspensi mobil dengan teknologi terkini dan mekanik bersertifikat.</p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Navigasi</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white transition">Beranda</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Layanan</Link></li>
            <li><Link to="/booking" className="hover:text-white transition">Booking</Link></li>
            <li><Link to="/membership" className="hover:text-white transition">Keanggotaan</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Kontak</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Telepon: 0857-8005-9864</li>
            <li>Email: info@garasioase.com</li>
            <li>Alamat: Tangerang Selatan, Banten</li>
            <li>Jam Operasional: 08:00 - 17:00</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Ikuti Kami</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition">WhatsApp</a></li>
            <li><a href="#" className="hover:text-white transition">Instagram</a></li>
            <li><a href="#" className="hover:text-white transition">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 pt-8 text-center text-gray-400 text-sm">
        <p>&copy; {currentYear} GarasiOase. All rights reserved.</p>
      </div>
    </footer>
  )
}
