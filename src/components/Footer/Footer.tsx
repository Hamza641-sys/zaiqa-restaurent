import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, Heart } from 'lucide-react'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">
                <span className="footer__logo-urdu">ذائقہ</span>
                <span className="footer__logo-en">RESTAURANT</span>
              </div>
              <p className="footer__tagline">
                Authentic Pakistani cuisine crafted with passion, tradition, and the finest ingredients.
                Every dish is a memory waiting to happen.
              </p>
              <div className="footer__socials">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer__social" aria-label="Facebook">
                  <FaFacebook size={18} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer__social" aria-label="Instagram">
                  <FaInstagram size={18} />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer__social" aria-label="YouTube">
                  <FaYoutube size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer__col">
              <h4 className="footer__col-title">Quick Links</h4>
              <ul className="footer__links">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'Our Menu', path: '/menu' },
                  { label: 'About Us', path: '/about' },
                  { label: 'Book a Table', path: '/reservation' },
                  { label: 'Contact', path: '/contact' },
                  { label: 'Admin Panel', path: '/admin' },
                ].map(l => (
                  <li key={l.path}>
                    <Link to={l.path} className="footer__link">→ {l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialties */}
            <div className="footer__col">
              <h4 className="footer__col-title">Our Specialties</h4>
              <ul className="footer__links">
                {[
                  'Kabuli Pulao کابلی پلاؤ',
                  'Karahi Gosht کڑاہی گوشت',
                  'Chapli Kabab چپلی کباب',
                  'Zaiqa Mixed Tray',
                  'Seekh Kabab سیخ کباب',
                  'Daal Mash دال ماش',
                ].map(item => (
                  <li key={item}>
                    <span className="footer__link footer__spec">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer__col">
              <h4 className="footer__col-title">Contact Us</h4>
              <div className="footer__contact-items">
                <div className="footer__contact-item">
                  <Phone size={16} />
                  <div>
                    <a href="tel:03335977007">0333-5977007</a>
                    <a href="tel:03369000480">0336-9000480</a>
                  </div>
                </div>
                <div className="footer__contact-item">
                  <MapPin size={16} />
                  <span>ذوالفقیف حسون، Pakistan</span>
                </div>
                <div className="footer__contact-item">
                  <Clock size={16} />
                  <span>Open Daily: 11 AM – 11 PM</span>
                </div>
              </div>

              <div className="footer__cta">
                <Link to="/reservation" className="btn btn-primary footer__cta-btn">
                  Reserve a Table
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} <span className="footer__bottom-brand">ذائقہ Restaurant</span>. All rights reserved.</p>
          <p className="footer__credits">
            Made with <Heart size={13} fill="currentColor" /> for authentic food lovers
          </p>
        </div>
      </div>
    </footer>
  )
}
