import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, Heart } from 'lucide-react'
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import { useSiteSettings } from '../../context/SiteSettingsContext'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  const { settings } = useSiteSettings()
  const r = settings.restaurant

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="footer__logo">
                <span className="footer__logo-urdu">{r.nameUrdu || 'ذائقہ'}</span>
                <span className="footer__logo-en">RESTAURANT</span>
              </div>
              <p className="footer__tagline">{r.tagline}</p>
              <div className="footer__socials">
                {r.facebook && <a href={r.facebook} target="_blank" rel="noreferrer" className="footer__social" aria-label="Facebook"><FaFacebook size={18} /></a>}
                {r.instagram && <a href={r.instagram} target="_blank" rel="noreferrer" className="footer__social" aria-label="Instagram"><FaInstagram size={18} /></a>}
                {r.youtube && <a href={r.youtube} target="_blank" rel="noreferrer" className="footer__social" aria-label="YouTube"><FaYoutube size={18} /></a>}
                {r.whatsapp && <a href={`https://wa.me/${r.whatsapp}`} target="_blank" rel="noreferrer" className="footer__social" aria-label="WhatsApp"><FaWhatsapp size={18} /></a>}
              </div>
            </div>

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
                  <li key={l.path}><Link to={l.path} className="footer__link">→ {l.label}</Link></li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Our Specialties</h4>
              <ul className="footer__links">
                {['Kabuli Pulao کابلی پلاؤ','Karahi Gosht کڑاہی گوشت','Chapli Kabab چپلی کباب','Zaiqa Mixed Tray','Seekh Kabab سیخ کباب','Daal Mash دال ماش'].map(item => (
                  <li key={item}><span className="footer__link footer__spec">{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Contact Us</h4>
              <div className="footer__contact-items">
                <div className="footer__contact-item">
                  <Phone size={16} />
                  <div>
                    <a href={`tel:${r.phone1.replace(/-/g,'')}`}>{r.phone1}</a>
                    {r.phone2 && <a href={`tel:${r.phone2.replace(/-/g,'')}`}>{r.phone2}</a>}
                  </div>
                </div>
                <div className="footer__contact-item">
                  <MapPin size={16} />
                  <span>{r.address}</span>
                </div>
                <div className="footer__contact-item">
                  <Clock size={16} />
                  <span>{r.openingDays}: {r.openingHours}</span>
                </div>
              </div>
              <div className="footer__cta">
                <Link to="/reservation" className="btn btn-primary footer__cta-btn">Reserve a Table</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} <span className="footer__bottom-brand">{r.nameUrdu} Restaurant</span>. All rights reserved.</p>
          <p className="footer__credits">Made with <Heart size={13} fill="currentColor" /> for authentic food lovers</p>
        </div>
      </div>
    </footer>
  )
}
