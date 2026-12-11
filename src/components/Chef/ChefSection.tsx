import { motion } from 'framer-motion'
import { Award, Heart, Utensils, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteSettings } from '../../context/SiteSettingsContext'
import './Chef.css'

const values = [
  {
    icon: <Heart size={24} />,
    title: 'Cooked with Love',
    desc: 'Every dish is prepared with the same care and warmth your mother puts into a home-cooked meal.',
  },
  {
    icon: <Award size={24} />,
    title: 'Authentic Recipes',
    desc: 'Traditional Pakistani recipes passed down through generations, preserved with integrity.',
  },
  {
    icon: <Utensils size={24} />,
    title: 'Fresh Ingredients',
    desc: 'We source the finest local ingredients daily to ensure the highest quality in every bite.',
  },
  {
    icon: <Users size={24} />,
    title: 'Family Atmosphere',
    desc: 'A welcoming space where families, friends, and food lovers gather to share memorable meals.',
  },
]

export default function ChefSection() {
  const { settings } = useSiteSettings()
  const { chef } = settings

  const chefPhotos = [
    {
      id: 1,
      src: chef.photo1,
      alt: 'Head Chef preparing dishes',
      caption: chef.photo1Caption,
    },
    {
      id: 2,
      src: chef.photo2,
      alt: 'Chef serving traditional dishes',
      caption: chef.photo2Caption,
    },
    {
      id: 3,
      src: chef.photo3,
      alt: 'Full meal tray presentation',
      caption: chef.photo3Caption,
    },
  ]

  return (
    <section className="chef-section section-padding" id="about">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-label">Our Story</span>
          <h2 className="section-title">The Heart Behind <span className="text-gradient">ذائقہ</span></h2>
          <p className="section-desc">
            More than a restaurant — a culinary journey rooted in tradition, served with pride.
          </p>
          <div className="divider" />
        </div>

        {/* Main Story Block */}
        <div className="chef__story">
          <motion.div
            className="chef__story-images"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="chef__photos-grid">
              {chefPhotos.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  className={`chef__photo-wrap chef__photo-wrap--${i + 1}`}
                  whileHover={{ scale: 1.03, zIndex: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="chef__photo"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80'
                    }}
                  />
                  <div className="chef__photo-caption">{photo.caption}</div>
                </motion.div>
              ))}

              {/* Floating badge */}
              <motion.div
                className="chef__badge-float"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              >
                <span className="chef__badge-num">15+</span>
                <span className="chef__badge-text">Years of Authentic Taste</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="chef__story-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="chef__story-label">
              <span>{chef.chefName}</span> — {chef.chefTitle}
            </div>
            <h3 className="chef__story-heading">
              Where Tradition Meets <br />
              <span className="text-gradient">Unforgettable Flavor</span>
            </h3>
            <p className="chef__story-para">{chef.storyPara1}</p>
            <p className="chef__story-para">{chef.storyPara2}</p>

            <div className="chef__story-quote">
              <blockquote>"{chef.quote}"</blockquote>
              <cite>— {chef.chefName}, {chef.chefTitle}</cite>
            </div>

            <div className="chef__story-actions">
              <Link to="/menu" className="btn btn-primary">Taste Our Menu</Link>
              <Link to="/reservation" className="btn btn-outline">Book a Table</Link>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="chef__values">
          {values.map((v, i) => (
            <motion.div
              key={i}
              className="chef__value-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div className="chef__value-icon">{v.icon}</div>
              <h4 className="chef__value-title">{v.title}</h4>
              <p className="chef__value-desc">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
