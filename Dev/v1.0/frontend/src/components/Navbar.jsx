import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="fixed w-full z-40 bg-dark/85 backdrop-blur-lg border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-3 text-white hover:opacity-80 transition">
        <img src="/images/logo.jpeg" alt="GarasiOase" className="h-10 w-10 rounded-full object-cover" />
        <span className="text-2xl font-black tracking-tight uppercase hidden sm:inline">Garasi<span className="text-orange-400">Oase</span></span>
      </Link>

      <div className="hidden md:flex gap-8 text-sm font-semibold tracking-wide">
        <Link to="/" className="text-white hover:text-orange-400 transition">Beranda</Link>
        <Link to="/services" className="text-gray-400 hover:text-white transition">Layanan</Link>
        <Link to="/booking" className="text-gray-400 hover:text-white transition">Booking</Link>
        <Link to="/membership" className="text-gray-400 hover:text-white transition">Keanggotaan</Link>
        <Link to="/contact" className="text-gray-400 hover:text-white transition">Kontak</Link>
      </div>

      <Link to="/booking" className="btn-outline px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
        Book Now
      </Link>
    </nav>
  )
}
