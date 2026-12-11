import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import OrderModal from './OrderModal'
import './Cart.css'

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalAmount } = useCart()
  const [showOrder, setShowOrder] = useState(false)

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCart}
              style={{ zIndex: 150 }}
            />
            <motion.div
              className="cart-sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {/* Header */}
              <div className="cart__header">
                <div className="cart__header-title">
                  <ShoppingBag size={22} />
                  <h3>Your Order</h3>
                  {totalItems > 0 && (
                    <span className="cart__count">{totalItems}</span>
                  )}
                </div>
                <button className="cart__close" onClick={closeCart}>
                  <X size={22} />
                </button>
              </div>

              {/* Items */}
              <div className="cart__items">
                <AnimatePresence>
                  {items.length === 0 ? (
                    <motion.div
                      className="cart__empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <ShoppingBag size={56} strokeWidth={1} />
                      <p>Your cart is empty</p>
                      <span>Add delicious dishes from our menu</span>
                      <button className="btn btn-primary" onClick={closeCart}>
                        Browse Menu
                      </button>
                    </motion.div>
                  ) : (
                    items.map(item => (
                      <motion.div
                        key={item.id}
                        className="cart__item"
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        {item.image && (
                          <img src={item.image} alt={item.name} className="cart__item-img" />
                        )}
                        <div className="cart__item-info">
                          <p className="cart__item-name">{item.name}</p>
                          <p className="cart__item-price">Rs. {item.price}</p>
                        </div>
                        <div className="cart__item-controls">
                          <button
                            className="cart__qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="cart__qty">{item.quantity}</span>
                          <button
                            className="cart__qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="cart__item-right">
                          <span className="cart__item-total">
                            Rs. {item.price * item.quantity}
                          </span>
                          <button
                            className="cart__remove-btn"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="cart__footer">
                  <div className="cart__summary">
                    <div className="cart__summary-row">
                      <span>Subtotal</span>
                      <span>Rs. {totalAmount}</span>
                    </div>
                    <div className="cart__summary-row">
                      <span>Delivery</span>
                      <span className="cart__free">Free</span>
                    </div>
                    <div className="cart__summary-row cart__summary-row--total">
                      <span>Total</span>
                      <span>Rs. {totalAmount}</span>
                    </div>
                  </div>
                  <motion.button
                    className="btn btn-primary cart__checkout-btn"
                    onClick={() => { setShowOrder(true); closeCart() }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Place Order <ArrowRight size={18} />
                  </motion.button>
                  <p className="cart__footer-note">
                    Cash on delivery available. Call us for large orders.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showOrder && <OrderModal onClose={() => setShowOrder(false)} />}
      </AnimatePresence>
    </>
  )
}
