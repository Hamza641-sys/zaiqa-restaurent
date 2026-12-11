import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Flame, Star, Clock, Eye } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useSiteSettings } from '../../context/SiteSettingsContext'
import { menuItems, menuCategories, type DishItem } from '../../data/menu'
import toast from 'react-hot-toast'
import DishModal from './DishModal'
import './Menu.css'

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null)
  const { addItem } = useCart()
  const { settings } = useSiteSettings()

  // Merge Firestore dish images over static defaults
  const getDishImage = (dish: DishItem): string => {
    return settings.dishImages?.[dish.id] || dish.image
  }

  const filtered = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(d => d.category === activeCategory)

  const handleAddToCart = (dish: DishItem) => {
    addItem({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      quantity: 1,
      image: getDishImage(dish),
      category: dish.category,
    })
    toast.success(`${dish.name} added to cart!`, {
      icon: '🛒',
      style: {
        borderRadius: '12px',
        background: '#1f2937',
        color: '#fff',
        fontWeight: '600',
      },
    })
  }

  return (
    <section className="menu-section section-padding" id="menu">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-label">Our Menu</span>
          <h2 className="section-title">Authentic Flavors, <span className="text-gradient">Every Dish</span></h2>
          <p className="section-desc">
            From the legendary Kabuli Pulao to sizzling Karahi — every dish is crafted fresh daily with the finest ingredients.
          </p>
          <div className="divider" />
        </div>

        {/* Category Filter */}
        <div className="menu__filters">
          {menuCategories.map(cat => (
            <motion.button
              key={cat.id}
              className={`menu__filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
              whileTap={{ scale: 0.95 }}
            >
              {cat.label}
              <span className="menu__filter-urdu">{cat.urdu}</span>
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="menu__grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((dish, i) => {
              const imgSrc = getDishImage(dish)
              return (
                <motion.div
                  key={dish.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="menu__card"
                >
                  {/* Image */}
                  <div className="menu__card-img-wrap">
                    <img
                      src={imgSrc}
                      alt={dish.name}
                      className="menu__card-img"
                      loading="lazy"
                      onError={e => {
                        ;(e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80'
                      }}
                    />
                    <div className="menu__card-img-overlay" />

                    {/* Badges */}
                    <div className="menu__card-badges">
                      {dish.isFeatured && (
                        <span className="badge badge-amber">
                          <Star size={10} fill="currentColor" /> Featured
                        </span>
                      )}
                      {dish.isSpicy && (
                        <span className="badge badge-red">
                          <Flame size={10} /> Spicy
                        </span>
                      )}
                    </div>

                    {/* Quick View */}
                    <button
                      className="menu__card-quick-view"
                      onClick={() => setSelectedDish(dish)}
                    >
                      <Eye size={16} /> Quick View
                    </button>
                  </div>

                  {/* Body */}
                  <div className="menu__card-body">
                    <div className="menu__card-header">
                      <div>
                        <h3 className="menu__card-name">{dish.name}</h3>
                        <p className="menu__card-urdu">{dish.urduName}</p>
                      </div>
                      <div className="menu__card-rating">
                        <Star size={13} fill="currentColor" />
                        <span>{dish.rating}</span>
                      </div>
                    </div>

                    <p className="menu__card-desc">{dish.description}</p>

                    <div className="menu__card-tags">
                      {dish.tags.map(tag => (
                        <span key={tag} className="menu__tag">{tag}</span>
                      ))}
                    </div>

                    <div className="menu__card-footer">
                      <div className="menu__card-price-wrap">
                        <span className="menu__card-price">Rs. {dish.price}</span>
                        <span className="menu__card-time">
                          <Clock size={12} /> {dish.prepTime}
                        </span>
                      </div>
                      <motion.button
                        className="menu__card-add-btn"
                        onClick={() => handleAddToCart(dish)}
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Dish Modal */}
      <AnimatePresence>
        {selectedDish && (
          <DishModal
            dish={{ ...selectedDish, image: getDishImage(selectedDish) }}
            onClose={() => setSelectedDish(null)}
            onAddToCart={() => {
              handleAddToCart(selectedDish)
              setSelectedDish(null)
            }}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
