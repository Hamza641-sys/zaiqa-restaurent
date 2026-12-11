import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Menu, X, Phone } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useSiteSettings } from '../../context/SiteSettingsContext'
import './Navbar.css'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'About Us', path: '/about' },
  { label: 'Reservation', path: '/reservation' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { totalItems, toggleCart } = useCart()
  const { settings } = useSiteSettings()
  const { phone1 } = settings.restaurant
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <span className="navbar__logo-urdu">ذائقہ</span>
            <span className="navbar__logo-en">Restaurant</span>
          </Link>

          {/* Desktop Nav */}
          <ul className="navbar__links">
            {navLinks.map(link => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="navbar__actions">
            <a href={`tel:${phone1.replace(/-/g,'')}`} className="navbar__phone">
              <Phone size={15} />
              <span>{phone1}</span>
            </a>

            <button className="navbar__cart-btn" onClick={toggleCart} aria-label="Open cart">
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <motion.span
                  className="navbar__cart-badge"
                  key={totalItems}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  {totalItems}
                </motion.span>
              )}
            </button>

            <Link to="/menu" className="btn btn-primary navbar__order-btn">
              Order Now
            </Link>

            {/* Hamburger */}
            <button
              className="navbar__hamburger"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="navbar__mobile"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="navbar__mobile-logo">
                <span className="navbar__logo-urdu">ذائقہ</span>
                <button onClick={() => setMobileOpen(false)} className="navbar__mobile-close">
                  <X size={24} />
                </button>
              </div>

              <ul className="navbar__mobile-links">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link
                      to={link.path}
                      className={`navbar__mobile-link ${location.pathname === link.path ? 'active' : ''}`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="navbar__mobile-footer">
                <a href={`tel:${phone1.replace(/-/g,'')}`} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                  <Phone size={16} /> {phone1}
                </a>
                <Link to="/menu" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Order Online
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
