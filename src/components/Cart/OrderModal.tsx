import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, CheckCircle, Loader } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { createOrder } from '../../firebase/firestore'
import toast from 'react-hot-toast'
import './Cart.css'

interface Props { onClose: () => void }

export default function OrderModal({ onClose }: Props) {
  const { items, totalAmount, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    orderType: 'delivery' as 'delivery' | 'pickup',
    notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.customerName || !form.customerPhone) {
      toast.error('Please fill in your name and phone number')
      return
    }
    setLoading(true)
    try {
      await createOrder({
        ...form,
        items,
        totalAmount,
        status: 'pending',
      })
      setSuccess(true)
      clearCart()
    } catch {
      toast.error('Failed to place order. Please call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <motion.div
        className="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ zIndex: 200 }}
      />
      <motion.div
        className="order-modal"
        initial={{ opacity: 0, scale: 0.88, x: '-50%', y: '-44%' }}
        animate={{ opacity: 1, scale: 1,    x: '-50%', y: '-50%' }}
        exit={{   opacity: 0, scale: 0.88, x: '-50%', y: '-44%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        style={{ top: '50%', left: '50%' }}
      >
        <button className="order-modal__close" onClick={onClose}>
          <X size={20} />
        </button>

        {success ? (
          <div className="order-modal__success">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <CheckCircle size={72} />
            </motion.div>
            <h3>Order Placed!</h3>
            <p>Thank you! Your order has been received. We'll confirm via phone shortly.</p>
            <div className="order-modal__success-contact">
              <p>Questions? Call us:</p>
              <a href="tel:03335977007">0333-5977007</a>
            </div>
            <button className="btn btn-primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <div className="order-modal__header">
              <h3>Complete Your Order</h3>
              <p>Rs. {totalAmount} • {items.length} item{items.length !== 1 ? 's' : ''}</p>
            </div>

            <form className="order-modal__form" onSubmit={handleSubmit}>
              <div className="order-modal__type">
                <label className={`order-modal__type-btn ${form.orderType === 'delivery' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="orderType"
                    value="delivery"
                    checked={form.orderType === 'delivery'}
                    onChange={handleChange}
                  />
                  🛵 Delivery
                </label>
                <label className={`order-modal__type-btn ${form.orderType === 'pickup' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="orderType"
                    value="pickup"
                    checked={form.orderType === 'pickup'}
                    onChange={handleChange}
                  />
                  🏠 Self Pickup
                </label>
              </div>

              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  className="form-input"
                  type="text"
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input
                  className="form-input"
                  type="tel"
                  name="customerPhone"
                  value={form.customerPhone}
                  onChange={handleChange}
                  placeholder="03XX-XXXXXXX"
                  required
                />
              </div>

              {form.orderType === 'delivery' && (
                <div className="form-group">
                  <label className="form-label">Delivery Address</label>
                  <input
                    className="form-input"
                    type="text"
                    name="customerAddress"
                    value={form.customerAddress}
                    onChange={handleChange}
                    placeholder="Street, Area, City"
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Special Instructions</label>
                <textarea
                  className="form-textarea"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Any special requests or notes..."
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary order-modal__submit"
                disabled={loading}
              >
                {loading ? <><Loader size={18} className="spin" /> Placing Order...</> : `Confirm Order — Rs. ${totalAmount}`}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </>
  )
}
