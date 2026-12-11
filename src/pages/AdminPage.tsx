import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag, Calendar, Image, Settings,
  CheckCircle, XCircle, Clock, ChefHat,
  Loader, Save, Eye, RefreshCw, TrendingUp,
  Edit3, Camera, Utensils, Star, Home
} from 'lucide-react'
import {
  subscribeToOrders, subscribeToReservations,
  updateOrderStatus, updateReservationStatus,
  type Order, type Reservation
} from '../firebase/firestore'
import {
  subscribeSiteSettings, updateHeroSettings,
  updateChefSettings, updateDishImage,
  defaultSettings, type SiteSettings
} from '../firebase/siteSettings'
import { menuItems } from '../data/menu'
import toast from 'react-hot-toast'
import './Admin.css'

type Tab = 'dashboard' | 'orders' | 'reservations' | 'hero-images' | 'chef-images' | 'dish-images' | 'chef-info'

const orderStatusColors: Record<Order['status'], string> = {
  pending: 'status-pending',
  confirmed: 'status-confirmed',
  preparing: 'status-preparing',
  delivered: 'status-delivered',
  cancelled: 'status-cancelled',
}
const orderStatuses: Order['status'][] = ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled']

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [orders, setOrders] = useState<Order[]>([])
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [loadingData, setLoadingData] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    const unsubOrders = subscribeToOrders(data => { setOrders(data); setLoadingData(false) })
    const unsubRes = subscribeToReservations(data => setReservations(data))
    const unsubSettings = subscribeSiteSettings(data => setSettings(data))
    return () => { unsubOrders(); unsubRes(); unsubSettings() }
  }, [])

  const handleOrderStatus = async (id: string, status: Order['status']) => {
    setUpdating(id)
    try { await updateOrderStatus(id, status); toast.success(`Order → ${status}`) }
    catch { toast.error('Update failed') }
    finally { setUpdating(null) }
  }

  const handleResStatus = async (id: string, status: Reservation['status']) => {
    setUpdating(id)
    try { await updateReservationStatus(id, status); toast.success(`Reservation ${status}`) }
    catch { toast.error('Update failed') }
    finally { setUpdating(null) }
  }

  const stats = [
    { icon: <ShoppingBag size={22} />, label: 'Total Orders', value: orders.length, color: '#d97706', bg: '#fef3c7' },
    { icon: <Clock size={22} />, label: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: '#dc2626', bg: '#fee2e2' },
    { icon: <CheckCircle size={22} />, label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, color: '#16a34a', bg: '#dcfce7' },
    { icon: <Calendar size={22} />, label: 'Reservations', value: reservations.length, color: '#7c3aed', bg: '#ede9fe' },
  ]

  const navItems: { id: Tab; label: string; icon: React.ReactNode; group: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <TrendingUp size={18} />, group: 'Overview' },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag size={18} />, group: 'Management' },
    { id: 'reservations', label: 'Reservations', icon: <Calendar size={18} />, group: 'Management' },
    { id: 'hero-images', label: 'Hero Slides', icon: <Home size={18} />, group: 'Images' },
    { id: 'chef-images', label: 'Chef Photos', icon: <Camera size={18} />, group: 'Images' },
    { id: 'dish-images', label: 'Dish Images', icon: <Utensils size={18} />, group: 'Images' },
    { id: 'chef-info', label: 'Chef Info & Text', icon: <Edit3 size={18} />, group: 'Images' },
  ]

  return (
    <div className="admin2">
      {/* Sidebar */}
      <aside className={`admin2__sidebar ${sidebarOpen ? '' : 'admin2__sidebar--collapsed'}`}>
        <div className="admin2__sidebar-logo">
          <ChefHat size={28} />
          {sidebarOpen && (
            <div>
              <span className="admin2__sidebar-brand">ذائقہ</span>
              <span className="admin2__sidebar-sub">Admin Panel</span>
            </div>
          )}
          <button className="admin2__sidebar-toggle" onClick={() => setSidebarOpen(v => !v)}>
            {sidebarOpen ? '←' : '→'}
          </button>
        </div>

        <nav className="admin2__nav">
          {['Overview', 'Management', 'Images'].map(group => (
            <div key={group} className="admin2__nav-group">
              {sidebarOpen && <span className="admin2__nav-group-label">{group}</span>}
              {navItems.filter(n => n.group === group).map(item => (
                <button
                  key={item.id}
                  className={`admin2__nav-item ${tab === item.id ? 'active' : ''}`}
                  onClick={() => setTab(item.id)}
                  title={!sidebarOpen ? item.label : ''}
                >
                  {item.icon}
                  {sidebarOpen && <span>{item.label}</span>}
                  {item.id === 'orders' && orders.filter(o => o.status === 'pending').length > 0 && (
                    <span className="admin2__nav-badge">{orders.filter(o => o.status === 'pending').length}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {sidebarOpen && (
          <div className="admin2__sidebar-footer">
            <a href="/" target="_blank" className="admin2__view-site">
              <Eye size={15} /> View Live Site
            </a>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="admin2__main">
        {/* Top Bar */}
        <div className="admin2__topbar">
          <div className="admin2__topbar-title">
            {navItems.find(n => n.id === tab)?.icon}
            <h2>{navItems.find(n => n.id === tab)?.label}</h2>
          </div>
          <div className="admin2__topbar-right">
            <span className="admin2__topbar-user">hamxan017@gmail.com</span>
            <div className="admin2__topbar-dot" />
          </div>
        </div>

        <div className="admin2__content">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {/* ── DASHBOARD ─────────────────────────── */}
              {tab === 'dashboard' && (
                <div className="admin2__dashboard">
                  <div className="admin2__stats-grid">
                    {stats.map((s, i) => (
                      <div key={i} className="admin2__stat" style={{ '--stat-color': s.color, '--stat-bg': s.bg } as React.CSSProperties}>
                        <div className="admin2__stat-icon">{s.icon}</div>
                        <div className="admin2__stat-info">
                          <span className="admin2__stat-value">{s.value}</span>
                          <span className="admin2__stat-label">{s.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="admin2__revenue-card">
                    <TrendingUp size={20} />
                    <span>Total Revenue (Delivered Orders):</span>
                    <strong>Rs. {orders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.totalAmount, 0).toLocaleString()}</strong>
                  </div>

                  <div className="admin2__quick-grid">
                    <div className="admin2__quick-card">
                      <h3>Recent Orders</h3>
                      {orders.slice(0, 5).map(o => (
                        <div key={o.id} className="admin2__quick-row">
                          <span>{o.customerName}</span>
                          <span className={`admin2__status ${orderStatusColors[o.status]}`}>{o.status}</span>
                          <span className="admin2__quick-amt">Rs. {o.totalAmount}</span>
                        </div>
                      ))}
                      {orders.length === 0 && <p className="admin2__empty-sm">No orders yet</p>}
                    </div>
                    <div className="admin2__quick-card">
                      <h3>Upcoming Reservations</h3>
                      {reservations.filter(r => r.status !== 'cancelled').slice(0, 5).map(r => (
                        <div key={r.id} className="admin2__quick-row">
                          <span>{r.guestName}</span>
                          <span className="admin2__quick-date">{r.date} {r.time}</span>
                          <span className="admin2__quick-guests">{r.guests} guests</span>
                        </div>
                      ))}
                      {reservations.length === 0 && <p className="admin2__empty-sm">No reservations yet</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* ── ORDERS ────────────────────────────── */}
              {tab === 'orders' && (
                <OrdersTab
                  orders={orders}
                  loading={loadingData}
                  updating={updating}
                  onStatusChange={handleOrderStatus}
                />
              )}

              {/* ── RESERVATIONS ──────────────────────── */}
              {tab === 'reservations' && (
                <ReservationsTab
                  reservations={reservations}
                  updating={updating}
                  onStatusChange={handleResStatus}
                />
              )}

              {/* ── HERO IMAGES ───────────────────────── */}
              {tab === 'hero-images' && (
                <HeroImagesTab settings={settings} />
              )}

              {/* ── CHEF IMAGES ───────────────────────── */}
              {tab === 'chef-images' && (
                <ChefImagesTab settings={settings} />
              )}

              {/* ── DISH IMAGES ───────────────────────── */}
              {tab === 'dish-images' && (
                <DishImagesTab settings={settings} />
              )}

              {/* ── CHEF INFO ─────────────────────────── */}
              {tab === 'chef-info' && (
                <ChefInfoTab settings={settings} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// ORDERS TAB
// ════════════════════════════════════════════════════════
function OrdersTab({ orders, loading, updating, onStatusChange }: {
  orders: Order[]
  loading: boolean
  updating: string | null
  onStatusChange: (id: string, s: Order['status']) => void
}) {
  const [filter, setFilter] = useState<'all' | Order['status']>('all')
  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  return (
    <div>
      <div className="admin2__filter-bar">
        {(['all', 'pending', 'confirmed', 'preparing', 'delivered', 'cancelled'] as const).map(f => (
          <button key={f} className={`admin2__filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f} {f !== 'all' && <span>({orders.filter(o => o.status === f).length})</span>}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="admin2__loading"><Loader size={36} className="spin" /><p>Loading...</p></div>
      ) : filtered.length === 0 ? (
        <div className="admin2__empty"><ShoppingBag size={48} strokeWidth={1} /><p>No orders found</p></div>
      ) : (
        <div className="admin2__table-wrap">
          <table className="admin2__table">
            <thead>
              <tr>
                <th>#</th><th>Customer</th><th>Phone</th><th>Items</th>
                <th>Amount</th><th>Type</th><th>Address</th><th>Notes</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => (
                <tr key={order.id}>
                  <td className="admin2__td-num">{i + 1}</td>
                  <td className="admin2__td-bold">{order.customerName}</td>
                  <td><a href={`tel:${order.customerPhone}`} className="admin2__link">{order.customerPhone}</a></td>
                  <td className="admin2__td-items">{order.items.map(it => `${it.name} ×${it.quantity}`).join(', ')}</td>
                  <td className="admin2__td-price">Rs. {order.totalAmount}</td>
                  <td><span className={`admin2__badge admin2__badge--${order.orderType}`}>{order.orderType === 'delivery' ? '🛵' : '🏠'} {order.orderType}</span></td>
                  <td className="admin2__td-addr">{order.customerAddress || '—'}</td>
                  <td className="admin2__td-notes">{order.notes || '—'}</td>
                  <td>
                    <select
                      className="admin2__select"
                      value={order.status}
                      onChange={e => onStatusChange(order.id!, e.target.value as Order['status'])}
                      disabled={updating === order.id}
                    >
                      {orderStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ════════════════════════════════════════════════════════
// RESERVATIONS TAB
// ════════════════════════════════════════════════════════
function ReservationsTab({ reservations, updating, onStatusChange }: {
  reservations: Reservation[]
  updating: string | null
  onStatusChange: (id: string, s: Reservation['status']) => void
}) {
  return reservations.length === 0 ? (
    <div className="admin2__empty"><Calendar size={48} strokeWidth={1} /><p>No reservations yet</p></div>
  ) : (
    <div className="admin2__table-wrap">
      <table className="admin2__table">
        <thead>
          <tr><th>#</th><th>Guest</th><th>Phone</th><th>Date</th><th>Time</th><th>Guests</th><th>Requests</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {reservations.map((r, i) => (
            <tr key={r.id}>
              <td className="admin2__td-num">{i + 1}</td>
              <td className="admin2__td-bold">{r.guestName}</td>
              <td><a href={`tel:${r.guestPhone}`} className="admin2__link">{r.guestPhone}</a></td>
              <td>{r.date}</td>
              <td>{r.time}</td>
              <td>{r.guests}</td>
              <td className="admin2__td-notes">{r.specialRequests || '—'}</td>
              <td>
                <span className={`admin2__status ${r.status === 'confirmed' ? 'status-delivered' : r.status === 'cancelled' ? 'status-cancelled' : 'status-pending'}`}>
                  {r.status}
                </span>
              </td>
              <td>
                <div className="admin2__actions">
                  {r.status !== 'confirmed' && (
                    <button className="admin2__action-btn admin2__action-btn--confirm" onClick={() => onStatusChange(r.id!, 'confirmed')} disabled={updating === r.id}>
                      <CheckCircle size={14} /> Confirm
                    </button>
                  )}
                  {r.status !== 'cancelled' && (
                    <button className="admin2__action-btn admin2__action-btn--cancel" onClick={() => onStatusChange(r.id!, 'cancelled')} disabled={updating === r.id}>
                      <XCircle size={14} /> Cancel
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// HERO IMAGES TAB
// ════════════════════════════════════════════════════════
function HeroImagesTab({ settings }: { settings: SiteSettings }) {
  const [slides, setSlides] = useState({ ...settings.hero })
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  useEffect(() => { setSlides({ ...settings.hero }) }, [settings.hero])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateHeroSettings(slides)
      toast.success('Hero slides updated! Live on website.', { icon: '🎉' })
    } catch { toast.error('Save failed') }
    finally { setSaving(false) }
  }

  const slideLabels = [
    { key: 'slide1', label: 'Slide 1 — Main Hero' },
    { key: 'slide2', label: 'Slide 2' },
    { key: 'slide3', label: 'Slide 3' },
    { key: 'slide4', label: 'Slide 4' },
  ]

  return (
    <div className="admin2__img-manager">
      <div className="admin2__img-manager-header">
        <div>
          <h3>Hero Background Slides</h3>
          <p>These 4 images rotate as the homepage background slideshow. Paste any image URL to change them instantly.</p>
        </div>
        <button className="btn btn-primary admin2__save-btn" onClick={handleSave} disabled={saving}>
          {saving ? <><Loader size={16} className="spin" /> Saving...</> : <><Save size={16} /> Save Changes</>}
        </button>
      </div>

      <div className="admin2__img-grid">
        {slideLabels.map(({ key, label }) => (
          <ImageEditCard
            key={key}
            label={label}
            value={slides[key as keyof typeof slides]}
            onChange={val => setSlides(s => ({ ...s, [key]: val }))}
            onPreview={setPreview}
          />
        ))}
      </div>

      {preview && <ImagePreviewModal src={preview} onClose={() => setPreview(null)} />}
    </div>
  )
}

// ════════════════════════════════════════════════════════
// CHEF IMAGES TAB
// ════════════════════════════════════════════════════════
function ChefImagesTab({ settings }: { settings: SiteSettings }) {
  const [chef, setChef] = useState({ ...settings.chef })
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  useEffect(() => { setChef({ ...settings.chef }) }, [settings.chef])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateChefSettings(chef)
      toast.success('Chef photos updated! Live on website.', { icon: '📸' })
    } catch { toast.error('Save failed') }
    finally { setSaving(false) }
  }

  const photoFields = [
    { key: 'photo1', captionKey: 'photo1Caption', label: 'Chef Photo 1 (Main — Top Left)' },
    { key: 'photo2', captionKey: 'photo2Caption', label: 'Chef Photo 2 (Top Right)' },
    { key: 'photo3', captionKey: 'photo3Caption', label: 'Chef Photo 3 (Bottom)' },
  ]

  return (
    <div className="admin2__img-manager">
      <div className="admin2__img-manager-header">
        <div>
          <h3>Chef / About Section Photos</h3>
          <p>These 3 photos appear in the "Our Story" section. Use local paths like <code>/chef1.jpg</code> or any image URL.</p>
        </div>
        <button className="btn btn-primary admin2__save-btn" onClick={handleSave} disabled={saving}>
          {saving ? <><Loader size={16} className="spin" /> Saving...</> : <><Save size={16} /> Save Changes</>}
        </button>
      </div>

      <div className="admin2__img-grid admin2__img-grid--3">
        {photoFields.map(({ key, captionKey, label }) => (
          <div key={key} className="admin2__img-card">
            <div className="admin2__img-preview-wrap">
              <img
                src={chef[key as keyof typeof chef] as string}
                alt={label}
                className="admin2__img-preview"
                onError={e => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=No+Image' }}
              />
              <button className="admin2__img-preview-btn" onClick={() => setPreview(chef[key as keyof typeof chef] as string)}>
                <Eye size={16} /> Preview
              </button>
            </div>
            <div className="admin2__img-fields">
              <label className="admin2__img-label">{label}</label>
              <div className="admin2__img-input-wrap">
                <input
                  className="admin2__img-input"
                  type="text"
                  value={chef[key as keyof typeof chef] as string}
                  onChange={e => setChef(c => ({ ...c, [key]: e.target.value }))}
                  placeholder="Paste image URL or /chef1.jpg"
                />
              </div>
              <label className="admin2__img-label" style={{ marginTop: '0.5rem' }}>Caption</label>
              <input
                className="admin2__img-input"
                type="text"
                value={chef[captionKey as keyof typeof chef] as string}
                onChange={e => setChef(c => ({ ...c, [captionKey]: e.target.value }))}
                placeholder="Caption text..."
              />
            </div>
          </div>
        ))}
      </div>

      {preview && <ImagePreviewModal src={preview} onClose={() => setPreview(null)} />}
    </div>
  )
}

// ════════════════════════════════════════════════════════
// DISH IMAGES TAB
// ════════════════════════════════════════════════════════
function DishImagesTab({ settings }: { settings: SiteSettings }) {
  const [images, setImages] = useState<Record<string, string>>({ ...settings.dishImages })
  const [savingId, setSavingId] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  useEffect(() => { setImages({ ...settings.dishImages }) }, [settings.dishImages])

  const handleSaveOne = async (dishId: string) => {
    setSavingId(dishId)
    try {
      await updateDishImage(dishId, images[dishId])
      toast.success('Dish image updated!', { icon: '🍽️' })
    } catch { toast.error('Save failed') }
    finally { setSavingId(null) }
  }

  const filtered = menuItems.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.urduName.includes(search) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="admin2__img-manager">
      <div className="admin2__img-manager-header">
        <div>
          <h3>Dish Images ({menuItems.length} dishes)</h3>
          <p>Change any dish photo by pasting a new image URL and clicking Save. Changes go live instantly.</p>
        </div>
        <input
          className="admin2__search"
          type="text"
          placeholder="Search dishes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="admin2__dish-grid">
        {filtered.map(dish => (
          <div key={dish.id} className="admin2__dish-card">
            <div className="admin2__dish-img-wrap">
              <img
                src={images[dish.id] || dish.image}
                alt={dish.name}
                className="admin2__dish-img"
                onError={e => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=No+Image' }}
              />
              <button className="admin2__dish-preview-btn" onClick={() => setPreview(images[dish.id] || dish.image)}>
                <Eye size={14} />
              </button>
              <span className="admin2__dish-category">{dish.categoryLabel}</span>
            </div>
            <div className="admin2__dish-body">
              <div className="admin2__dish-names">
                <strong>{dish.name}</strong>
                <span>{dish.urduName}</span>
              </div>
              <div className="admin2__dish-price">Rs. {dish.price}</div>
              <div className="admin2__dish-url-row">
                <input
                  className="admin2__img-input"
                  type="text"
                  value={images[dish.id] || ''}
                  onChange={e => setImages(imgs => ({ ...imgs, [dish.id]: e.target.value }))}
                  placeholder="Paste new image URL here..."
                />
                <button
                  className="admin2__dish-save-btn"
                  onClick={() => handleSaveOne(dish.id)}
                  disabled={savingId === dish.id}
                  title="Save this dish image"
                >
                  {savingId === dish.id ? <Loader size={14} className="spin" /> : <Save size={14} />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {preview && <ImagePreviewModal src={preview} onClose={() => setPreview(null)} />}
    </div>
  )
}

// ════════════════════════════════════════════════════════
// CHEF INFO TAB
// ════════════════════════════════════════════════════════
function ChefInfoTab({ settings }: { settings: SiteSettings }) {
  const [chef, setChef] = useState({ ...settings.chef })
  const [saving, setSaving] = useState(false)

  useEffect(() => { setChef({ ...settings.chef }) }, [settings.chef])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateChefSettings(chef)
      toast.success('Chef info updated! Live on website.', { icon: '✅' })
    } catch { toast.error('Save failed') }
    finally { setSaving(false) }
  }

  return (
    <div className="admin2__img-manager">
      <div className="admin2__img-manager-header">
        <div>
          <h3>Chef Info & About Text</h3>
          <p>Edit the chef name, title, story paragraphs, and quote that appear on the About/Home page.</p>
        </div>
        <button className="btn btn-primary admin2__save-btn" onClick={handleSave} disabled={saving}>
          {saving ? <><Loader size={16} className="spin" /> Saving...</> : <><Save size={16} /> Save All Changes</>}
        </button>
      </div>

      <div className="admin2__info-form">
        <div className="admin2__info-row">
          <div className="form-group">
            <label className="form-label">Chef Name (Urdu)</label>
            <input className="form-input" value={chef.chefName} onChange={e => setChef(c => ({ ...c, chefName: e.target.value }))} placeholder="ذوالفقیف حسون" />
          </div>
          <div className="form-group">
            <label className="form-label">Chef Title</label>
            <input className="form-input" value={chef.chefTitle} onChange={e => setChef(c => ({ ...c, chefTitle: e.target.value }))} placeholder="Founder & Head Chef" />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Story Paragraph 1</label>
          <textarea className="form-textarea" rows={4} value={chef.storyPara1} onChange={e => setChef(c => ({ ...c, storyPara1: e.target.value }))} />
        </div>

        <div className="form-group">
          <label className="form-label">Story Paragraph 2</label>
          <textarea className="form-textarea" rows={4} value={chef.storyPara2} onChange={e => setChef(c => ({ ...c, storyPara2: e.target.value }))} />
        </div>

        <div className="form-group">
          <label className="form-label">Chef Quote (Urdu)</label>
          <input className="form-input" value={chef.quote} onChange={e => setChef(c => ({ ...c, quote: e.target.value }))} placeholder="گھر کا ذائقہ باہر لے آیا..." style={{ fontFamily: 'var(--font-urdu)', fontSize: '1rem' }} />
        </div>

        <div className="admin2__info-preview">
          <h4>Live Preview</h4>
          <div className="admin2__info-preview-box">
            <p className="admin2__preview-label">{chef.chefName} — {chef.chefTitle}</p>
            <p className="admin2__preview-para">{chef.storyPara1}</p>
            <p className="admin2__preview-para">{chef.storyPara2}</p>
            <blockquote className="admin2__preview-quote">"{chef.quote}"</blockquote>
          </div>
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// SHARED: Image Edit Card
// ════════════════════════════════════════════════════════
function ImageEditCard({ label, value, onChange, onPreview }: {
  label: string
  value: string
  onChange: (v: string) => void
  onPreview: (v: string) => void
}) {
  return (
    <div className="admin2__img-card">
      <div className="admin2__img-preview-wrap">
        <img
          src={value}
          alt={label}
          className="admin2__img-preview"
          onError={e => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x400?text=Invalid+URL' }}
        />
        <button className="admin2__img-preview-btn" onClick={() => onPreview(value)}>
          <Eye size={16} /> Preview
        </button>
      </div>
      <div className="admin2__img-fields">
        <label className="admin2__img-label">{label}</label>
        <div className="admin2__img-input-wrap">
          <input
            className="admin2__img-input"
            type="text"
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder="Paste image URL here..."
          />
        </div>
        <p className="admin2__img-hint">
          Use Unsplash, Google Images, or upload to <a href="https://imgbb.com" target="_blank" rel="noreferrer">imgbb.com</a> and paste the link.
        </p>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// SHARED: Image Preview Modal
// ════════════════════════════════════════════════════════
function ImagePreviewModal({ src, onClose }: { src: string; onClose: () => void }) {
  return (
    <>
      <motion.div
        className="overlay"
        style={{ zIndex: 300 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="admin2__preview-modal"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <img src={src} alt="Preview" onError={e => { (e.target as HTMLImageElement).alt = 'Could not load image' }} />
        <button className="admin2__preview-close btn btn-primary" onClick={onClose}>Close</button>
      </motion.div>
    </>
  )
}
