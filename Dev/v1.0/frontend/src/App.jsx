import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Home from './pages/Home'
import Services from './pages/Services'
import Booking from './pages/Booking'
import Membership from './pages/Membership'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import AdminLogin from './pages/admin/Login'
import AdminDashboard from './pages/admin/Dashboard'
import AdminServices from './pages/admin/Services'
import AdminBookings from './pages/admin/Bookings'
import AdminMemberships from './pages/admin/Memberships'
import AdminInquiries from './pages/admin/Inquiries'
import AdminMedia from './pages/admin/Media'
import AdminContent from './pages/admin/Content'
import AdminLayout from './pages/admin/Layout'

function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-dark">
      <Navbar />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
        <Route path="/booking" element={<PublicLayout><Booking /></PublicLayout>} />
        <Route path="/membership" element={<PublicLayout><Membership /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
        <Route path="/dashboard" element={<PublicLayout><Dashboard /></PublicLayout>} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/services" element={<AdminLayout><AdminServices /></AdminLayout>} />
        <Route path="/admin/bookings" element={<AdminLayout><AdminBookings /></AdminLayout>} />
        <Route path="/admin/memberships" element={<AdminLayout><AdminMemberships /></AdminLayout>} />
        <Route path="/admin/inquiries" element={<AdminLayout><AdminInquiries /></AdminLayout>} />
        <Route path="/admin/media" element={<AdminLayout><AdminMedia /></AdminLayout>} />
        <Route path="/admin/content" element={<AdminLayout><AdminContent /></AdminLayout>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
