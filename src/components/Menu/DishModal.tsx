import { motion } from 'framer-motion'
import { X, ShoppingCart, Flame, Star, Clock, Tag } from 'lucide-react'
import type { DishItem } from '../../data/menu'
import './Menu.css'

interface Props {
  dish: DishItem
  onClose: () => void
  onAddToCart: () => void
}

export default function DishModal({ dish, onClose, onAddToCart }: Props) {
  return (
    <>
      <motion.div
        className="overlay"
        style={{ zIndex: 199 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="dish-modal"
        initial={{ opacity: 0, scale: 0.88, x: '-50%', y: '-44%' }}
        animate={{ opacity: 1, scale: 1,    x: '-50%', y: '-50%' }}
        exit={{   opacity: 0, scale: 0.88, x: '-50%', y: '-44%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        style={{ top: '50%', left: '50%' }}
      >
        <button className="dish-modal__close" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="dish-modal__img-wrap">
          <img src={dish.image} alt={dish.name} className="dish-modal__img" />
          <div className="dish-modal__img-overlay" />
          <div className="dish-modal__img-name">
            <h2>{dish.name}</h2>
            <p className="dish-modal__img-urdu">{dish.urduName}</p>
          </div>
        </div>

        <div className="dish-modal__body">
          <div className="dish-modal__meta">
            <span className="dish-modal__category">{dish.categoryLabel}</span>
            <div className="dish-modal__rating">
              <Star size={14} fill="currentColor" />
              <span>{dish.rating} / 5.0</span>
            </div>
            {dish.isSpicy && (
              <span className="badge badge-red"><Flame size={12} /> Spicy</span>
            )}
          </div>

          <p className="dish-modal__desc">{dish.description}</p>

          <div className="dish-modal__info">
            <div className="dish-modal__info-item">
              <Clock size={16} />
              <span>Prep time: <strong>{dish.prepTime}</strong></span>
            </div>
            <div className="dish-modal__info-item">
              <Tag size={16} />
              <span>{dish.tags.join(' • ')}</span>
            </div>
          </div>

          <div className="dish-modal__footer">
            <span className="dish-modal__price">Rs. {dish.price}</span>
            <motion.button
              className="btn btn-primary"
              onClick={onAddToCart}
              whileTap={{ scale: 0.95 }}
              style={{ gap: '8px' }}
            >
              <ShoppingCart size={18} />
              Add to Cart
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  )
}
