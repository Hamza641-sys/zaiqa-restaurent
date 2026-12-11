import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Star, ArrowRight, Flame } from 'lucide-react'
import Hero from '../components/Hero/Hero'
import ChefSection from '../components/Chef/ChefSection'
import { menuItems } from '../data/menu'
import { useCart } from '../context/CartContext'
import { useSiteSettings } from '../context/SiteSettingsContext'
import toast from 'react-hot-toast'
import './Home.css'

const featured = menuItems.filter(d => d.isFeatured).slice(0, 6)

export default function HomePage() {
  const { addItem } = useCart()
  const { settings } = useSiteSettings()

  const getDishImage = (dish: typeof menuItems[0]) =>
    settings.dishImages?.[dish.id] || dish.image

  const handleAdd = (dish: typeof menuItems[0]) => {
    addItem({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      quantity: 1,
      image: getDishImage(dish),
      category: dish.category,
    })
    toast.success(`${dish.name} added!`, {
      icon: '🛒',
      style: { borderRadius: '12px', background: '#1f2937', color: '#fff' },
    })
  }

  return (
    <main>
      <Hero />

      {/* Featured Dishes */}
      <section className="featured section-padding" id="featured">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Must Try</span>
            <h2 className="section-title">Our Signature <span className="text-gradient">Dishes</span></h2>
            <p className="section-desc">
              Handpicked favourites that keep our guests coming back — from the legendary Kabuli Pulao to our sizzling Chapli Kabab.
            </p>
            <div className="divider" />
          </div>

          <div className="featured__grid">
            {featured.map((dish, i) => (
              <motion.div
                key={dish.id}
                className="featured__card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="featured__card-img-wrap">
                  <img
                    src={getDishImage(dish)}
                    alt={dish.name}
                    className="featured__card-img"
                    loading="lazy"
                    onError={e => {
                      ;(e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80'
                    }}
                  />
                  <div className="featured__card-overlay" />
                  <div className="featured__card-top">
                    {dish.isSpicy && (
                      <span className="badge badge-red"><Flame size={10} /> Spicy</span>
                    )}
                  </div>
                  <div className="featured__card-bottom">
                    <span className="featured__card-rating">
                      <Star size={13} fill="currentColor" /> {dish.rating}
                    </span>
                  </div>
                </div>
                <div className="featured__card-body">
                  <div className="featured__card-names">
                    <h3>{dish.name}</h3>
                    <span className="featured__card-urdu">{dish.urduName}</span>
                  </div>
                  <p className="featured__card-desc">{dish.description.slice(0, 90)}...</p>
                  <div className="featured__card-footer">
                    <span className="featured__card-price">Rs. {dish.price}</span>
                    <motion.button
                      className="btn btn-primary featured__card-btn"
                      onClick={() => handleAdd(dish)}
                      whileTap={{ scale: 0.92 }}
                    >
                      Order Now
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/menu" className="btn btn-outline" style={{ gap: '8px' }}>
              View Full Menu <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <ChefSection />

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-banner__bg" />
        <div className="container cta-banner__inner">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="cta-banner__urdu">ابھی آرڈر کریں</h2>
            <h3 className="cta-banner__title">Ready for an Unforgettable Meal?</h3>
            <p className="cta-banner__desc">
              Order online for delivery or pickup, or walk in and experience ذائقہ's warm hospitality firsthand.
            </p>
            <div className="cta-banner__actions">
              <Link to="/menu" className="btn btn-primary cta-banner__btn">Order Online</Link>
              <Link to="/reservation" className="btn btn-white cta-banner__btn">Book a Table</Link>
              <a href="tel:03335977007" className="btn btn-outline cta-banner__btn cta-banner__btn--call">
                📞 Call Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
