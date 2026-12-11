import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingBag, Calendar, MessageSquare, TrendingUp,
  CheckCircle, XCircle, Clock, ChefHat, RefreshCw, Loader
} from 'lucide-react'
import {
  subscribeToOrders, subscribeToReservations,
  updateOrderStatus, updateReservationStatus,
  type Order, type Reservation
} from '../firebase/firestore'
import toast from 'react-hot-toast'
import './Admin.css'

type Tab = 'orders' | 'reservations'

const orderStatusColors: Record<Order['status'], string> = {
  pending: 'status-pending',
  confirmed: 'status-confirmed',
  preparing: 'status-preparing',
  delivered: 'status-delivered',
  cancelled: 'status-cancelled',
}

const orderStatuses: Order['status'][] = ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled']

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('orders')
  const [orders, setOrders] = useState<Order[]>([])
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    const unsubOrders = subscribeToOrders(data => {
      setOrders(data)
      setLoading(false)
    })
    const unsubRes = subscribeToReservations(data => {
      setReservations(data)
    })
    return () => { unsubOrders(); unsubRes() }
  }, [])

  const handleOrderStatus = async (id: string, status: Order['status']) => {
    setUpdating(id)
    try {
      await updateOrderStatus(id, status)
      toast.success(`Order status updated to ${status}`)
    } catch {
      toast.error('Failed to update order')
    } finally {
      setUpdating(null)
    }
  }

  const handleResStatus = async (id: string, status: Reservation['status']) => {
    setUpdating(id)
    try {
      await updateReservationStatus(id, status)
      toast.success(`Reservation ${status}`)
    } catch {
      toast.error('Failed to update reservation')
    } finally {
      setUpdating(null)
    }
  }

  const stats = [
    { icon: <ShoppingBag size={24} />, label: 'Total Orders', value: orders.length, color: 'var(--amber-600)' },
    { icon: <Clock size={24} />, label: 'Pending Orders', value: orders.filter(o => o.status === 'pending').length, color: '#f59e0b' },
    { icon: <CheckCircle size={24} />, label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, color: 'var(--green-600)' },
    { icon: <Calendar size={24} />, label: 'Reservations', value: reservations.length, color: '#8b5cf6' },
  ]

  return (
    <div className="admin-page">
      {/* Header */}
      <div className="admin__header">
        <div className="container">
          <div className="admin__header-inner">
            <div className="admin__title">
              <ChefHat size={32} />
              <div>
                <h1>ذائقہ Admin Panel</h1>
                <p>Restaurant Management Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container admin__body">
        {/* Stats */}
        <div className="admin__stats">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="admin__stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="admin__stat-icon" style={{ color: s.color }}>{s.icon}</div>
              <div className="admin__stat-value">{s.value}</div>
              <div className="admin__stat-label">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Revenue Estimate */}
        <div className="admin__revenue">
          <TrendingUp size={20} />
          <span>Estimated Revenue (delivered): </span>
          <strong>
            Rs. {orders
              .filter(o => o.status === 'delivered')
              .reduce((sum, o) => sum + o.totalAmount, 0)
              .toLocaleString()}
          </strong>
        </div>

        {/* Tabs */}
        <div className="admin__tabs">
          <button className={`admin__tab ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>
            <ShoppingBag size={18} /> Orders ({orders.length})
          </button>
          <button className={`admin__tab ${tab === 'reservations' ? 'active' : ''}`} onClick={() => setTab('reservations')}>
            <Calendar size={18} /> Reservations ({reservations.length})
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="admin__loading">
            <Loader size={40} className="spin" />
            <p>Loading data from Firebase...</p>
          </div>
        ) : tab === 'orders' ? (
          <div className="admin__table-wrap">
            {orders.length === 0 ? (
              <div className="admin__empty">
                <ShoppingBag size={48} strokeWidth={1} />
                <p>No orders yet</p>
              </div>
            ) : (
              <table className="admin__table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Items</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td className="admin__td-name">{order.customerName}</td>
                      <td><a href={`tel:${order.customerPhone}`}>{order.customerPhone}</a></td>
                      <td className="admin__td-items">
                        {order.items.map(i => `${i.name} x${i.quantity}`).join(', ')}
                      </td>
                      <td className="admin__td-amount">Rs. {order.totalAmount}</td>
                      <td>
                        <span className={`admin__badge admin__badge--${order.orderType}`}>
                          {order.orderType === 'delivery' ? '🛵' : '🏠'} {order.orderType}
                        </span>
                      </td>
                      <td>
                        <span className={`admin__status ${orderStatusColors[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <select
                          className="admin__status-select"
                          value={order.status}
                          onChange={e => handleOrderStatus(order.id!, e.target.value as Order['status'])}
                          disabled={updating === order.id}
                        >
                          {orderStatuses.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="admin__table-wrap">
            {reservations.length === 0 ? (
              <div className="admin__empty">
                <Calendar size={48} strokeWidth={1} />
                <p>No reservations yet</p>
              </div>
            ) : (
              <table className="admin__table">
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Phone</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Guests</th>
                    <th>Special Requests</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map(res => (
                    <tr key={res.id}>
                      <td className="admin__td-name">{res.guestName}</td>
                      <td><a href={`tel:${res.guestPhone}`}>{res.guestPhone}</a></td>
                      <td>{res.date}</td>
                      <td>{res.time}</td>
                      <td>{res.guests}</td>
                      <td className="admin__td-notes">{res.specialRequests || '—'}</td>
                      <td>
                        <span className={`admin__status ${res.status === 'confirmed' ? 'status-delivered' : res.status === 'cancelled' ? 'status-cancelled' : 'status-pending'}`}>
                          {res.status}
                        </span>
                      </td>
                      <td>
                        <div className="admin__res-actions">
                          {res.status !== 'confirmed' && (
                            <button
                              className="admin__action-btn admin__action-btn--confirm"
                              onClick={() => handleResStatus(res.id!, 'confirmed')}
                              disabled={updating === res.id}
                            >
                              <CheckCircle size={15} /> Confirm
                            </button>
                          )}
                          {res.status !== 'cancelled' && (
                            <button
                              className="admin__action-btn admin__action-btn--cancel"
                              onClick={() => handleResStatus(res.id!, 'cancelled')}
                              disabled={updating === res.id}
                            >
                              <XCircle size={15} /> Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
