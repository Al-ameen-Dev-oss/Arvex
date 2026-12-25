
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import TrackRequest from './pages/TrackRequest'
import Privacy from './pages/Privacy'

import ProtectedAdminRoute from './Admin/components/ProtectedAdminRoute'
import AdminLogin from './Admin/pages/AdminLogin'
import AdminDashboard from './Admin/pages/AdminDashboard'

function PublicLayout() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/track" element={<TrackRequest />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      {/* Admin Login */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* Protected Admin Dashboard */}
      <Route element={<ProtectedAdminRoute />}>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
      </Route>

      {/* Public Website */}
      <Route path="/*" element={<PublicLayout />} />
    </Routes>
  )
}

export default App
