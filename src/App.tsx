import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { AnimatePresence, motion } from 'framer-motion'

import { CartProvider } from './context/CartContext'
import { SiteSettingsProvider } from './context/SiteSettingsContext'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import CartSidebar from './components/Cart/CartSidebar'

import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import AboutPage from './pages/AboutPage'
import ReservationPage from './pages/ReservationPage'
import ContactPage from './pages/ContactPage'
import AdminPage from './pages/AdminPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [pathname])
  return null
}

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.35, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
)

function AppRoutes() {
  const location = useLocation()
  const isAdmin = location.pathname === '/admin'

  return (
    <>
      <ScrollToTop />
      {!isAdmin && <Navbar />}
      <CartSidebar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"           element={<PageWrapper><HomePage /></PageWrapper>} />
          <Route path="/menu"       element={<PageWrapper><MenuPage /></PageWrapper>} />
          <Route path="/about"      element={<PageWrapper><AboutPage /></PageWrapper>} />
          <Route path="/reservation" element={<PageWrapper><ReservationPage /></PageWrapper>} />
          <Route path="/contact"    element={<PageWrapper><ContactPage /></PageWrapper>} />
          <Route path="/admin"      element={<PageWrapper><AdminPage /></PageWrapper>} />
          <Route path="*" element={
            <PageWrapper>
              <div style={{
                minHeight: '100vh', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', gap: '1rem', paddingTop: '5rem',
              }}>
                <h1 style={{ fontSize: '5rem', color: 'var(--amber-600)' }}>404</h1>
                <p style={{ fontSize: '1.2rem', color: 'var(--gray-500)' }}>Page not found</p>
                <a href="/" className="btn btn-primary">Go Home</a>
              </div>
            </PageWrapper>
          } />
        </Routes>
      </AnimatePresence>

      {!isAdmin && <Footer />}

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { fontFamily: 'var(--font-body)' },
        }}
      />
    </>
  )
}

export default function App() {
  return (
    <Router>
      <SiteSettingsProvider>
        <CartProvider>
          <AppRoutes />
        </CartProvider>
      </SiteSettingsProvider>
    </Router>
  )
}
