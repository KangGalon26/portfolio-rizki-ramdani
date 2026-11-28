import { Routes, Route, Navigate } from 'react-router-dom'
import { usePortfolio } from './context/PortfolioContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import './App.css'

/** Route guard: /admin is only reachable while the owner session is active. */
function ProtectedAdmin() {
  const { isAuthed } = usePortfolio()
  return isAuthed ? <AdminDashboard /> : <Navigate to="/owner" replace />
}

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <main>
                <Home />
              </main>
              <Footer />
            </>
          }
        />
        {/* Hidden owner login — no link to this route exists anywhere in the public UI. */}
        <Route path="/owner" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedAdmin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
