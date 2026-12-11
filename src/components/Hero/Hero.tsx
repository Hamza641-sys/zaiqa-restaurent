import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone, MapPin, Clock, Star, ChevronDown, Utensils, Award } from 'lucide-react'
import './Hero.css'

const stats = [
  { icon: <Utensils size={20} />, value: '25+', label: 'Signature Dishes' },
  { icon: <Star size={20} />, value: '4.9★', label: 'Customer Rating' },
  { icon: <Award size={20} />, value: '15+', label: 'Years of Taste' },
  { icon: <Clock size={20} />, value: '11am–11pm', label: 'Open Daily' },
]

// High-quality food images for slideshow
const heroImages = [
  'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1600&q=85',
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1600&q=85',
  'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=1600&q=85',
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=85',
]

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section className="hero" ref={heroRef} id="home">
      {/* Parallax Background */}
      <motion.div className="hero__bg" style={{ y: bgY }}>
        <div className="hero__bg-slideshow">
          {heroImages.map((src, i) => (
            <div
              key={i}
              className="hero__bg-slide"
              style={{
                backgroundImage: `url(${src})`,
                animationDelay: `${i * 5}s`,
              }}
            />
          ))}
        </div>
        <div className="hero__bg-overlay" />
        <div className="hero__bg-pattern" />
      </motion.div>

      {/* Content */}
      <motion.div className="hero__content container" style={{ opacity }}>
        {/* Top badge */}
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Star size={14} fill="currentColor" />
          <span>Authentic Pakistani Cuisine Since 2009</span>
          <Star size={14} fill="currentColor" />
        </motion.div>

        {/* Urdu Name — the star of the show */}
        <motion.div
          className="hero__name"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="hero__urdu-name">ذائقہ</h1>
          <div className="hero__name-divider">
            <span className="hero__name-line" />
            <span className="hero__name-diamond">◆</span>
            <span className="hero__name-line" />
          </div>
          <p className="hero__subtitle-en">R E S T A U R A N T</p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          Where every bite tells a story of tradition, warmth, and authentic flavor.
          <br />
          <span className="hero__tagline-urdu">گھر جیسا ذائقہ — بازار جیسی رونق</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <Link to="/menu" className="btn btn-primary hero__cta-main">
            <Utensils size={18} />
            Explore Our Menu
          </Link>
          <Link to="/reservation" className="btn btn-white hero__cta-secondary">
            Book a Table
          </Link>
          <a href="tel:03335977007" className="btn btn-outline hero__cta-call">
            <Phone size={18} />
            Call Now
          </a>
        </motion.div>

        {/* Info Bar */}
        <motion.div
          className="hero__info"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
        >
          <div className="hero__info-item">
            <Phone size={16} />
            <span>0333-5977007 / 0336-9000480</span>
          </div>
          <div className="hero__info-sep">|</div>
          <div className="hero__info-item">
            <Clock size={16} />
            <span>Open Daily: 11:00 AM – 11:00 PM</span>
          </div>
          <div className="hero__info-sep">|</div>
          <div className="hero__info-item">
            <MapPin size={16} />
            <span>ذوالفقیف حسون، Pakistan</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        className="hero__stats"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.1 }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="hero__stat"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <span className="hero__stat-icon">{stat.icon}</span>
            <span className="hero__stat-value">{stat.value}</span>
            <span className="hero__stat-label">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#featured"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  )
}
