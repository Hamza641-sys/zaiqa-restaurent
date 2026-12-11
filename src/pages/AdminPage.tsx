import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag, Calendar, TrendingUp, ChefHat, Loader,
  Save, Eye, CheckCircle, XCircle, Clock, Edit3,
  Camera, Utensils, Home, Phone, Settings, Star,
  DollarSign, ToggleLeft, ToggleRight, MessageSquare,
  Globe, MapPin, Image
} from 'lucide-react'
import {
  subscribeToOrders, subscribeToReservations,
  updateOrderStatus, updateReservationStatus,
  type Order, type Reservation
} from '../firebase/firestore'
import {
  subscribeSiteSettings,
  saveRestaurantInfo, saveHeroSettings, saveChefSettings,
  saveDishImage, saveAllDishPrices, saveDishAvailability,
  defaultSettings, type SiteSettings, type RestaurantInfo
} from '../firebase/siteSettings'
import { menuItems } from '../data/menu'
import toast from 'react-hot-toast'
import './Admin.css'

type Tab =
  | 'dashboard' | 'orders' | 'reservations'
  | 'restaurant' | 'hero-images' | 'hero-text'
  | 'chef-photos' | 'chef-info'
  | 'dish-images' | 'dish-prices' | 'dish-availability'
  | 'social' | 'contact-info'

const orderStatusColors: Record<Order['status'], string> = {
  pending: 'status-pending', confirmed: 'status-confirmed',
  preparing: 'status-preparing', delivered: 'status-delivered', cancelled: 'status-cancelled',
}
const orderStatuses: Order['status'][] = ['pending','confirmed','preparing','delivered','cancelled']

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard' as Tab,     label: 'Dashboard',        icon: <TrendingUp size={17} /> },
    ]
  },
  {
    label: 'Orders & Bookings',
    items: [
      { id: 'orders' as Tab,        label: 'Orders',           icon: <ShoppingBag size={17} /> },
      { id: 'reservations' as Tab,  label: 'Reservations',     icon: <Calendar size={17} /> },
    ]
  },
  {
    label: 'Restaurant Info',
    items: [
      { id: 'restaurant' as Tab,    label: 'Basic Info',       icon: <Settings size={17} /> },
      { id: 'contact-info' as Tab,  label: 'Phone & Address',  icon: <Phone size={17} /> },
      { id: 'social' as Tab,        label: 'Social Media',     icon: <Globe size={17} /> },
    ]
  },
  {
    label: 'Homepage',
    items: [
      { id: 'hero-images' as Tab,   label: 'Hero Slides',      icon: <Home size={17} /> },
      { id: 'hero-text' as Tab,     label: 'Hero Text',        icon: <Edit3 size={17} /> },
    ]
  },
  {
    label: 'Chef & About',
    items: [
      { id: 'chef-photos' as Tab,   label: 'Chef Photos',      icon: <Camera size={17} /> },
      { id: 'chef-info' as Tab,     label: 'Chef Info & Text', icon: <ChefHat size={17} /> },
    ]
  },
  {
    label: 'Menu Management',
    items: [
      { id: 'dish-images' as Tab,   label: 'Dish Images',      icon: <Image size={17} /> },
      { id: 'dish-prices' as Tab,   label: 'Dish Prices',      icon: <DollarSign size={17} /> },
      { id: 'dish-availability' as Tab, label: 'Availability', icon: <ToggleRight size={17} /> },
    ]
  },
]

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('dashboard')
  const [orders, setOrders] = useState<Order[]>([])
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings)
  const [loadingData, setLoadingData] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const u1 = subscribeToOrders(d => { setOrders(d); setLoadingData(false) })
    const u2 = subscribeToReservations(setReservations)
    const u3 = subscribeSiteSettings(setSettings)
    return () => { u1(); u2(); u3() }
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
    { icon: <ShoppingBag size={22} />, label: 'Total Orders',   value: orders.length,                                        color: '#d97706', bg: '#fef3c7' },
    { icon: <Clock size={22} />,       label: 'Pending',         value: orders.filter(o=>o.status==='pending').length,        color: '#dc2626', bg: '#fee2e2' },
    { icon: <CheckCircle size={22} />, label: 'Delivered',       value: orders.filter(o=>o.status==='delivered').length,      color: '#16a34a', bg: '#dcfce7' },
    { icon: <Calendar size={22} />,    label: 'Reservations',    value: reservations.length,                                  color: '#7c3aed', bg: '#ede9fe' },
    { icon: <DollarSign size={22} />,  label: 'Revenue (est.)',  value: `Rs.${orders.filter(o=>o.status==='delivered').reduce((s,o)=>s+o.totalAmount,0).toLocaleString()}`, color: '#0369a1', bg: '#e0f2fe' },
    { icon: <Star size={22} />,        label: 'Pending Res.',    value: reservations.filter(r=>r.status==='pending').length,  color: '#ea580c', bg: '#ffedd5' },
  ]

  const currentTab = NAV_GROUPS.flatMap(g=>g.items).find(i=>i.id===tab)

  return (
    <div className="admin2">
      {/* ── Sidebar ───────────────────────────────── */}
      <aside className={`admin2__sidebar ${collapsed ? 'admin2__sidebar--collapsed' : ''}`}>
        <div className="admin2__sidebar-logo">
          <ChefHat size={26} />
          {!collapsed && <div><span className="admin2__sidebar-brand">ذائقہ</span><span className="admin2__sidebar-sub">Admin Panel</span></div>}
          <button className="admin2__sidebar-toggle" onClick={() => setCollapsed(v=>!v)}>{collapsed ? '→' : '←'}</button>
        </div>

        <nav className="admin2__nav">
          {NAV_GROUPS.map(group => (
            <div key={group.label} className="admin2__nav-group">
              {!collapsed && <span className="admin2__nav-group-label">{group.label}</span>}
              {group.items.map(item => (
                <button
                  key={item.id}
                  className={`admin2__nav-item ${tab === item.id ? 'active' : ''}`}
                  onClick={() => setTab(item.id)}
                  title={collapsed ? item.label : ''}
                >
                  {item.icon}
                  {!collapsed && <span>{item.label}</span>}
                  {item.id === 'orders' && orders.filter(o=>o.status==='pending').length > 0 && (
                    <span className="admin2__nav-badge">{orders.filter(o=>o.status==='pending').length}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {!collapsed && (
          <div className="admin2__sidebar-footer">
            <a href="/" target="_blank" className="admin2__view-site"><Eye size={14} /> View Live Site</a>
          </div>
        )}
      </aside>

      {/* ── Main ──────────────────────────────────── */}
      <main className="admin2__main">
        <div className="admin2__topbar">
          <div className="admin2__topbar-title">
            {currentTab?.icon}
            <h2>{currentTab?.label}</h2>
          </div>
          <div className="admin2__topbar-right">
            <span className="admin2__topbar-user">hamxan017@gmail.com</span>
            <div className="admin2__topbar-dot" />
          </div>
        </div>

        <div className="admin2__content">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:0.18}}>

              {tab === 'dashboard'       && <DashboardTab stats={stats} orders={orders} reservations={reservations} />}
              {tab === 'orders'          && <OrdersTab orders={orders} loading={loadingData} updating={updating} onStatus={handleOrderStatus} />}
              {tab === 'reservations'    && <ReservationsTab reservations={reservations} updating={updating} onStatus={handleResStatus} />}
              {tab === 'restaurant'      && <RestaurantTab settings={settings} />}
              {tab === 'contact-info'    && <ContactInfoTab settings={settings} />}
              {tab === 'social'          && <SocialTab settings={settings} />}
              {tab === 'hero-images'     && <HeroImagesTab settings={settings} />}
              {tab === 'hero-text'       && <HeroTextTab settings={settings} />}
              {tab === 'chef-photos'     && <ChefPhotosTab settings={settings} />}
              {tab === 'chef-info'       && <ChefInfoTab settings={settings} />}
              {tab === 'dish-images'     && <DishImagesTab settings={settings} />}
              {tab === 'dish-prices'     && <DishPricesTab settings={settings} />}
              {tab === 'dish-availability' && <DishAvailabilityTab settings={settings} />}

            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════════════════════
function DashboardTab({ stats, orders, reservations }: { stats: any[]; orders: Order[]; reservations: Reservation[] }) {
  return (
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
      <div className="admin2__quick-grid">
        <div className="admin2__quick-card">
          <h3>Recent Orders</h3>
          {orders.length === 0 && <p className="admin2__empty-sm">No orders yet</p>}
          {orders.slice(0,6).map(o => (
            <div key={o.id} className="admin2__quick-row">
              <span>{o.customerName}</span>
              <span className={`admin2__status ${orderStatusColors[o.status]}`}>{o.status}</span>
              <span className="admin2__quick-amt">Rs. {o.totalAmount}</span>
            </div>
          ))}
        </div>
        <div className="admin2__quick-card">
          <h3>Upcoming Reservations</h3>
          {reservations.length === 0 && <p className="admin2__empty-sm">No reservations yet</p>}
          {reservations.filter(r=>r.status!=='cancelled').slice(0,6).map(r => (
            <div key={r.id} className="admin2__quick-row">
              <span>{r.guestName}</span>
              <span className="admin2__quick-date">{r.date} {r.time}</span>
              <span className="admin2__quick-guests">{r.guests} guests</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// ORDERS
// ════════════════════════════════════════════════════════
function OrdersTab({ orders, loading, updating, onStatus }: { orders: Order[]; loading: boolean; updating: string | null; onStatus: (id: string, s: Order['status']) => void }) {
  const [filter, setFilter] = useState<'all'|Order['status']>('all')
  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)
  return (
    <div>
      <div className="admin2__filter-bar">
        {(['all','pending','confirmed','preparing','delivered','cancelled'] as const).map(f => (
          <button key={f} className={`admin2__filter-btn ${filter===f?'active':''}`} onClick={()=>setFilter(f)}>
            {f} {f!=='all' && <span>({orders.filter(o=>o.status===f).length})</span>}
          </button>
        ))}
      </div>
      {loading ? <div className="admin2__loading"><Loader size={36} className="spin" /><p>Loading...</p></div>
      : filtered.length === 0 ? <div className="admin2__empty"><ShoppingBag size={48} strokeWidth={1} /><p>No orders found</p></div>
      : (
        <div className="admin2__table-wrap">
          <table className="admin2__table">
            <thead><tr><th>#</th><th>Customer</th><th>Phone</th><th>Items</th><th>Amount</th><th>Type</th><th>Address</th><th>Notes</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map((o,i) => (
                <tr key={o.id}>
                  <td className="admin2__td-num">{i+1}</td>
                  <td className="admin2__td-bold">{o.customerName}</td>
                  <td><a href={`tel:${o.customerPhone}`} className="admin2__link">{o.customerPhone}</a></td>
                  <td className="admin2__td-items">{o.items.map(it=>`${it.name} ×${it.quantity}`).join(', ')}</td>
                  <td className="admin2__td-price">Rs. {o.totalAmount}</td>
                  <td><span className={`admin2__badge admin2__badge--${o.orderType}`}>{o.orderType==='delivery'?'🛵':'🏠'} {o.orderType}</span></td>
                  <td className="admin2__td-addr">{o.customerAddress||'—'}</td>
                  <td className="admin2__td-notes">{o.notes||'—'}</td>
                  <td>
                    <select className="admin2__select" value={o.status} onChange={e=>onStatus(o.id!,e.target.value as Order['status'])} disabled={updating===o.id}>
                      {orderStatuses.map(s=><option key={s} value={s}>{s}</option>)}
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
// RESERVATIONS
// ════════════════════════════════════════════════════════
function ReservationsTab({ reservations, updating, onStatus }: { reservations: Reservation[]; updating: string|null; onStatus: (id:string,s:Reservation['status'])=>void }) {
  return reservations.length === 0
    ? <div className="admin2__empty"><Calendar size={48} strokeWidth={1}/><p>No reservations yet</p></div>
    : (
      <div className="admin2__table-wrap">
        <table className="admin2__table">
          <thead><tr><th>#</th><th>Guest</th><th>Phone</th><th>Date</th><th>Time</th><th>Guests</th><th>Requests</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {reservations.map((r,i)=>(
              <tr key={r.id}>
                <td className="admin2__td-num">{i+1}</td>
                <td className="admin2__td-bold">{r.guestName}</td>
                <td><a href={`tel:${r.guestPhone}`} className="admin2__link">{r.guestPhone}</a></td>
                <td>{r.date}</td><td>{r.time}</td><td>{r.guests}</td>
                <td className="admin2__td-notes">{r.specialRequests||'—'}</td>
                <td><span className={`admin2__status ${r.status==='confirmed'?'status-delivered':r.status==='cancelled'?'status-cancelled':'status-pending'}`}>{r.status}</span></td>
                <td>
                  <div className="admin2__actions">
                    {r.status!=='confirmed' && <button className="admin2__action-btn admin2__action-btn--confirm" onClick={()=>onStatus(r.id!,'confirmed')} disabled={updating===r.id}><CheckCircle size={14}/>Confirm</button>}
                    {r.status!=='cancelled' && <button className="admin2__action-btn admin2__action-btn--cancel"  onClick={()=>onStatus(r.id!,'cancelled')} disabled={updating===r.id}><XCircle size={14}/>Cancel</button>}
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
// RESTAURANT BASIC INFO
// ════════════════════════════════════════════════════════
function RestaurantTab({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({ ...settings.restaurant })
  const [saving, setSaving] = useState(false)
  useEffect(()=>setForm({...settings.restaurant}),[settings.restaurant])
  const set = (k: keyof RestaurantInfo, v: string) => setForm(f=>({...f,[k]:v}))
  const save = async () => {
    setSaving(true)
    try { await saveRestaurantInfo(form); toast.success('Restaurant info saved! 🎉') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }
  return (
    <FormCard title="Restaurant Basic Info" desc="Name, tagline, and general details shown across the website." onSave={save} saving={saving}>
      <div className="admin2__form-grid">
        <Field label="Restaurant Name (English)" value={form.name} onChange={v=>set('name',v)} />
        <Field label="Restaurant Name (Urdu)" value={form.nameUrdu} onChange={v=>set('nameUrdu',v)} urdu />
        <Field label="Tagline (English)" value={form.tagline} onChange={v=>set('tagline',v)} span2 />
        <Field label="Tagline (Urdu)" value={form.taglineUrdu} onChange={v=>set('taglineUrdu',v)} urdu span2 />
        <Field label="Opening Hours" value={form.openingHours} onChange={v=>set('openingHours',v)} placeholder="11:00 AM – 11:00 PM" />
        <Field label="Opening Days" value={form.openingDays} onChange={v=>set('openingDays',v)} placeholder="Open Daily (Mon – Sun)" />
        <Field label="Year Established" value={form.yearEstablished} onChange={v=>set('yearEstablished',v)} placeholder="2009" />
      </div>
    </FormCard>
  )
}

// ════════════════════════════════════════════════════════
// CONTACT INFO
// ════════════════════════════════════════════════════════
function ContactInfoTab({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({ ...settings.restaurant })
  const [saving, setSaving] = useState(false)
  useEffect(()=>setForm({...settings.restaurant}),[settings.restaurant])
  const set = (k: keyof RestaurantInfo, v: string) => setForm(f=>({...f,[k]:v}))
  const save = async () => {
    setSaving(true)
    try { await saveRestaurantInfo(form); toast.success('Contact info saved! 📞') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }
  return (
    <FormCard title="Phone, Address & Map" desc="Contact details shown in Navbar, Footer, Hero, and Contact page." onSave={save} saving={saving}>
      <div className="admin2__form-grid">
        <Field label="Phone Number 1 ★" value={form.phone1} onChange={v=>set('phone1',v)} placeholder="0333-5977007" />
        <Field label="Phone Number 2" value={form.phone2} onChange={v=>set('phone2',v)} placeholder="0336-9000480" />
        <Field label="Email" value={form.email} onChange={v=>set('email',v)} placeholder="info@zaiqarestaurant.pk" />
        <Field label="WhatsApp Number (digits only)" value={form.whatsapp} onChange={v=>set('whatsapp',v)} placeholder="03335977007" />
        <Field label="Address (English)" value={form.address} onChange={v=>set('address',v)} span2 />
        <Field label="Address (Urdu)" value={form.addressUrdu} onChange={v=>set('addressUrdu',v)} urdu span2 />
        <Field label="Google Maps Embed URL" value={form.mapEmbedUrl} onChange={v=>set('mapEmbedUrl',v)} span2 placeholder="https://www.google.com/maps/embed?pb=..." />
      </div>
      <div className="admin2__map-preview">
        <p className="admin2__section-hint">Map Preview:</p>
        <iframe src={form.mapEmbedUrl} title="Map Preview" allowFullScreen loading="lazy" />
      </div>
    </FormCard>
  )
}

// ════════════════════════════════════════════════════════
// SOCIAL MEDIA
// ════════════════════════════════════════════════════════
function SocialTab({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({ ...settings.restaurant })
  const [saving, setSaving] = useState(false)
  useEffect(()=>setForm({...settings.restaurant}),[settings.restaurant])
  const set = (k: keyof RestaurantInfo, v: string) => setForm(f=>({...f,[k]:v}))
  const save = async () => {
    setSaving(true)
    try { await saveRestaurantInfo(form); toast.success('Social links saved! 🌐') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }
  return (
    <FormCard title="Social Media Links" desc="Links shown in the footer. Leave blank to hide the icon." onSave={save} saving={saving}>
      <div className="admin2__form-grid">
        <Field label="Facebook URL" value={form.facebook} onChange={v=>set('facebook',v)} placeholder="https://facebook.com/yourpage" />
        <Field label="Instagram URL" value={form.instagram} onChange={v=>set('instagram',v)} placeholder="https://instagram.com/yourpage" />
        <Field label="YouTube URL" value={form.youtube} onChange={v=>set('youtube',v)} placeholder="https://youtube.com/@yourchannel" />
        <Field label="WhatsApp Number (digits only, for chat link)" value={form.whatsapp} onChange={v=>set('whatsapp',v)} placeholder="03335977007" />
      </div>
    </FormCard>
  )
}

// ════════════════════════════════════════════════════════
// HERO IMAGES
// ════════════════════════════════════════════════════════
function HeroImagesTab({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({ ...settings.hero })
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState<string|null>(null)
  useEffect(()=>setForm({...settings.hero}),[settings.hero])
  const save = async () => {
    setSaving(true)
    try { await saveHeroSettings(form); toast.success('Hero slides updated! 🖼️') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }
  const slides = [
    { key: 'slide1', label: 'Slide 1 — Main Background' },
    { key: 'slide2', label: 'Slide 2' },
    { key: 'slide3', label: 'Slide 3' },
    { key: 'slide4', label: 'Slide 4' },
  ]
  return (
    <>
      <FormCard title="Homepage Hero Background Slides" desc="These 4 images rotate as the homepage full-screen background. Paste any image URL." onSave={save} saving={saving}>
        <div className="admin2__img-grid">
          {slides.map(({key, label}) => (
            <ImageEditCard key={key} label={label} value={(form as any)[key]} onChange={v=>setForm(f=>({...f,[key]:v}))} onPreview={setPreview} />
          ))}
        </div>
      </FormCard>
      <AnimatePresence>{preview && <ImagePreviewModal src={preview} onClose={()=>setPreview(null)} />}</AnimatePresence>
    </>
  )
}

// ════════════════════════════════════════════════════════
// HERO TEXT
// ════════════════════════════════════════════════════════
function HeroTextTab({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({ ...settings.hero })
  const [saving, setSaving] = useState(false)
  useEffect(()=>setForm({...settings.hero}),[settings.hero])
  const save = async () => {
    setSaving(true)
    try { await saveHeroSettings(form); toast.success('Hero text updated! ✅') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }
  return (
    <FormCard title="Hero Section Text" desc="Text shown over the homepage hero background." onSave={save} saving={saving}>
      <div className="admin2__form-grid">
        <Field label="Badge Text (top of hero)" value={form.badge} onChange={v=>setForm(f=>({...f,badge:v}))} span2 placeholder="Authentic Pakistani Cuisine Since 2009" />
        <Field label="Main Tagline (English)" value={form.mainTagline} onChange={v=>setForm(f=>({...f,mainTagline:v}))} span2 />
        <Field label="Tagline (Urdu)" value={form.urduTagline} onChange={v=>setForm(f=>({...f,urduTagline:v}))} urdu span2 />
      </div>
      <div className="admin2__info-preview">
        <h4>Preview</h4>
        <div className="admin2__info-preview-box" style={{background:'#1a1a2e',padding:'2rem',borderRadius:'12px'}}>
          <p style={{color:'#fbbf24',fontSize:'0.8rem',letterSpacing:'2px',marginBottom:'0.5rem'}}>{form.badge}</p>
          <h2 style={{color:'white',fontSize:'1.4rem',marginBottom:'0.5rem',fontFamily:'Georgia'}}>ذائقہ Restaurant</h2>
          <p style={{color:'rgba(255,255,255,0.7)',marginBottom:'0.5rem'}}>{form.mainTagline}</p>
          <p style={{color:'#fbbf24',fontFamily:'serif',fontSize:'1rem'}}>{form.urduTagline}</p>
        </div>
      </div>
    </FormCard>
  )
}

// ════════════════════════════════════════════════════════
// CHEF PHOTOS
// ════════════════════════════════════════════════════════
function ChefPhotosTab({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({ ...settings.chef })
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState<string|null>(null)
  useEffect(()=>setForm({...settings.chef}),[settings.chef])
  const save = async () => {
    setSaving(true)
    try { await saveChefSettings(form); toast.success('Chef photos saved! 📸') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }
  const photos = [
    { key: 'photo1', captionKey: 'photo1Caption', label: 'Photo 1 — Top Left (Main)' },
    { key: 'photo2', captionKey: 'photo2Caption', label: 'Photo 2 — Top Right' },
    { key: 'photo3', captionKey: 'photo3Caption', label: 'Photo 3 — Bottom' },
  ]
  return (
    <>
      <FormCard title="Chef / About Section Photos" desc="3 photos shown in the About page collage. Use /chef1.jpg for local photos or any image URL." onSave={save} saving={saving}>
        <div className="admin2__img-grid admin2__img-grid--3">
          {photos.map(({key,captionKey,label}) => (
            <div key={key} className="admin2__img-card">
              <div className="admin2__img-preview-wrap">
                <img src={(form as any)[key]} alt={label} className="admin2__img-preview"
                  onError={e=>{(e.target as HTMLImageElement).src='https://via.placeholder.com/400x300?text=No+Image'}} />
                <button className="admin2__img-preview-btn" onClick={()=>setPreview((form as any)[key])}><Eye size={15}/> Preview</button>
              </div>
              <div className="admin2__img-fields">
                <label className="admin2__img-label">{label}</label>
                <input className="admin2__img-input" value={(form as any)[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} placeholder="URL or /chef1.jpg" />
                <label className="admin2__img-label" style={{marginTop:'0.5rem'}}>Caption</label>
                <input className="admin2__img-input" value={(form as any)[captionKey]} onChange={e=>setForm(f=>({...f,[captionKey]:e.target.value}))} placeholder="Caption..." />
              </div>
            </div>
          ))}
        </div>
      </FormCard>
      <AnimatePresence>{preview && <ImagePreviewModal src={preview} onClose={()=>setPreview(null)} />}</AnimatePresence>
    </>
  )
}

// ════════════════════════════════════════════════════════
// CHEF INFO & TEXT
// ════════════════════════════════════════════════════════
function ChefInfoTab({ settings }: { settings: SiteSettings }) {
  const [form, setForm] = useState({ ...settings.chef })
  const [saving, setSaving] = useState(false)
  useEffect(()=>setForm({...settings.chef}),[settings.chef])
  const save = async () => {
    setSaving(true)
    try { await saveChefSettings(form); toast.success('Chef info saved! ✅') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }
  return (
    <FormCard title="Chef Info & About Text" desc="Name, title, story paragraphs, and quote shown on the About/Home page." onSave={save} saving={saving}>
      <div className="admin2__form-grid">
        <Field label="Chef Name (Urdu)" value={form.chefName} onChange={v=>setForm(f=>({...f,chefName:v}))} urdu placeholder="شاہد لطیف" />
        <Field label="Chef Title" value={form.chefTitle} onChange={v=>setForm(f=>({...f,chefTitle:v}))} placeholder="Founder & Head Chef" />
        <Field label="Years of Experience" value={form.yearsExp} onChange={v=>setForm(f=>({...f,yearsExp:v}))} placeholder="15+" />
      </div>
      <div className="admin2__form-grid" style={{marginTop:'1rem'}}>
        <div className="form-group" style={{gridColumn:'1/-1'}}>
          <label className="form-label">Story Paragraph 1</label>
          <textarea className="form-textarea" rows={4} value={form.storyPara1} onChange={e=>setForm(f=>({...f,storyPara1:e.target.value}))} />
        </div>
        <div className="form-group" style={{gridColumn:'1/-1'}}>
          <label className="form-label">Story Paragraph 2</label>
          <textarea className="form-textarea" rows={4} value={form.storyPara2} onChange={e=>setForm(f=>({...f,storyPara2:e.target.value}))} />
        </div>
        <div className="form-group" style={{gridColumn:'1/-1'}}>
          <label className="form-label">Chef Quote (Urdu)</label>
          <input className="form-input" value={form.quote} onChange={e=>setForm(f=>({...f,quote:e.target.value}))} style={{fontFamily:'var(--font-urdu)',fontSize:'1rem'}} />
        </div>
      </div>
      <div className="admin2__info-preview">
        <h4>Preview</h4>
        <div className="admin2__info-preview-box">
          <p className="admin2__preview-label">{form.chefName} — {form.chefTitle} ({form.yearsExp} years)</p>
          <p className="admin2__preview-para">{form.storyPara1}</p>
          <p className="admin2__preview-para">{form.storyPara2}</p>
          <blockquote className="admin2__preview-quote">"{form.quote}"</blockquote>
        </div>
      </div>
    </FormCard>
  )
}

// ════════════════════════════════════════════════════════
// DISH IMAGES
// ════════════════════════════════════════════════════════
function DishImagesTab({ settings }: { settings: SiteSettings }) {
  const [images, setImages] = useState<Record<string,string>>({...settings.dishImages})
  const [savingId, setSavingId] = useState<string|null>(null)
  const [preview, setPreview] = useState<string|null>(null)
  const [search, setSearch] = useState('')
  useEffect(()=>setImages({...settings.dishImages}),[settings.dishImages])

  const handleSave = async (dishId: string) => {
    setSavingId(dishId)
    try { await saveDishImage(dishId, images[dishId]); toast.success('Image updated! 🍽️') }
    catch { toast.error('Save failed') } finally { setSavingId(null) }
  }

  const filtered = menuItems.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.urduName.includes(search))
  return (
    <>
      <div className="admin2__img-manager">
        <div className="admin2__img-manager-header">
          <div><h3>Dish Images ({menuItems.length} dishes)</h3><p>Paste a new URL and click Save (💾) for each dish. Changes go live instantly.</p></div>
          <input className="admin2__search" placeholder="Search dishes..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <div className="admin2__dish-grid">
          {filtered.map(dish => (
            <div key={dish.id} className="admin2__dish-card">
              <div className="admin2__dish-img-wrap">
                <img src={images[dish.id]||dish.image} alt={dish.name} className="admin2__dish-img"
                  onError={e=>{(e.target as HTMLImageElement).src='https://via.placeholder.com/300x200?text=No+Image'}} />
                <button className="admin2__dish-preview-btn" onClick={()=>setPreview(images[dish.id]||dish.image)}><Eye size={14}/></button>
                <span className="admin2__dish-category">{dish.categoryLabel}</span>
              </div>
              <div className="admin2__dish-body">
                <div className="admin2__dish-names"><strong>{dish.name}</strong><span>{dish.urduName}</span></div>
                <div className="admin2__dish-url-row">
                  <input className="admin2__img-input" value={images[dish.id]||''} onChange={e=>setImages(imgs=>({...imgs,[dish.id]:e.target.value}))} placeholder="Paste image URL..." />
                  <button className="admin2__dish-save-btn" onClick={()=>handleSave(dish.id)} disabled={savingId===dish.id} title="Save">
                    {savingId===dish.id ? <Loader size={14} className="spin"/> : <Save size={14}/>}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <AnimatePresence>{preview && <ImagePreviewModal src={preview} onClose={()=>setPreview(null)} />}</AnimatePresence>
    </>
  )
}

// ════════════════════════════════════════════════════════
// DISH PRICES
// ════════════════════════════════════════════════════════
function DishPricesTab({ settings }: { settings: SiteSettings }) {
  const [prices, setPrices] = useState<Record<string,number>>({...settings.dishPrices})
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  useEffect(()=>setPrices({...settings.dishPrices}),[settings.dishPrices])

  const saveAll = async () => {
    setSaving(true)
    try { await saveAllDishPrices(prices); toast.success('All prices saved! 💰') }
    catch { toast.error('Save failed') } finally { setSaving(false) }
  }

  const filtered = menuItems.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.urduName.includes(search))

  return (
    <div className="admin2__img-manager">
      <div className="admin2__img-manager-header">
        <div><h3>Dish Prices</h3><p>Update prices for all dishes. Click "Save All Prices" when done.</p></div>
        <div style={{display:'flex',gap:'1rem',alignItems:'center'}}>
          <input className="admin2__search" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} />
          <button className="btn btn-primary admin2__save-btn" onClick={saveAll} disabled={saving}>
            {saving ? <><Loader size={16} className="spin"/>Saving...</> : <><Save size={16}/>Save All Prices</>}
          </button>
        </div>
      </div>
      <div className="admin2__price-grid">
        {filtered.map(dish => (
          <div key={dish.id} className="admin2__price-card">
            <img src={settings.dishImages?.[dish.id]||dish.image} alt={dish.name} className="admin2__price-img"
              onError={e=>{(e.target as HTMLImageElement).src='https://via.placeholder.com/80x80?text=?'}} />
            <div className="admin2__price-info">
              <strong>{dish.name}</strong>
              <span>{dish.urduName}</span>
              <span className="admin2__price-cat">{dish.categoryLabel}</span>
            </div>
            <div className="admin2__price-input-wrap">
              <span className="admin2__price-rs">Rs.</span>
              <input
                className="admin2__price-input"
                type="number"
                min="0"
                value={prices[dish.id] ?? dish.price}
                onChange={e=>setPrices(p=>({...p,[dish.id]:parseInt(e.target.value)||0}))}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// DISH AVAILABILITY
// ════════════════════════════════════════════════════════
function DishAvailabilityTab({ settings }: { settings: SiteSettings }) {
  const [avail, setAvail] = useState<Record<string,boolean>>({...settings.dishAvailability})
  const [saving, setSaving] = useState<string|null>(null)
  useEffect(()=>setAvail({...settings.dishAvailability}),[settings.dishAvailability])

  const toggle = async (dishId: string) => {
    const newVal = !avail[dishId]
    setAvail(a=>({...a,[dishId]:newVal}))
    setSaving(dishId)
    try {
      await saveDishAvailability(dishId, newVal)
      toast.success(`${newVal ? '✅ Available' : '❌ Unavailable'}: ${menuItems.find(d=>d.id===dishId)?.name}`)
    } catch {
      toast.error('Update failed')
      setAvail(a=>({...a,[dishId]:!newVal})) // revert
    } finally { setSaving(null) }
  }

  const available = menuItems.filter(d => avail[d.id] !== false).length

  return (
    <div className="admin2__img-manager">
      <div className="admin2__img-manager-header">
        <div>
          <h3>Dish Availability</h3>
          <p>Toggle dishes on/off. Unavailable dishes show as "Sold Out" on the menu. <strong>{available}/{menuItems.length} available</strong></p>
        </div>
      </div>
      <div className="admin2__avail-grid">
        {menuItems.map(dish => {
          const isAvail = avail[dish.id] !== false
          return (
            <div key={dish.id} className={`admin2__avail-card ${!isAvail?'admin2__avail-card--off':''}`}>
              <img src={settings.dishImages?.[dish.id]||dish.image} alt={dish.name} className="admin2__avail-img"
                onError={e=>{(e.target as HTMLImageElement).src='https://via.placeholder.com/60x60?text=?'}} />
              <div className="admin2__avail-info">
                <strong>{dish.name}</strong>
                <span>{dish.categoryLabel}</span>
              </div>
              <button
                className={`admin2__avail-toggle ${isAvail?'admin2__avail-toggle--on':'admin2__avail-toggle--off'}`}
                onClick={()=>toggle(dish.id)}
                disabled={saving===dish.id}
              >
                {saving===dish.id ? <Loader size={16} className="spin"/> : isAvail ? <><ToggleRight size={20}/> Available</> : <><ToggleLeft size={20}/> Sold Out</>}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ════════════════════════════════════════════════════════

function FormCard({ title, desc, onSave, saving, children }: { title: string; desc: string; onSave: ()=>void; saving: boolean; children: React.ReactNode }) {
  return (
    <div className="admin2__form-card">
      <div className="admin2__form-card-header">
        <div><h3>{title}</h3><p>{desc}</p></div>
        <button className="btn btn-primary admin2__save-btn" onClick={onSave} disabled={saving}>
          {saving ? <><Loader size={16} className="spin"/>Saving...</> : <><Save size={16}/>Save Changes</>}
        </button>
      </div>
      <div className="admin2__form-card-body">{children}</div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, urdu, span2 }: {
  label: string; value: string; onChange: (v:string)=>void;
  placeholder?: string; urdu?: boolean; span2?: boolean
}) {
  return (
    <div className="form-group" style={span2?{gridColumn:'1/-1'}:{}}>
      <label className="form-label">{label}</label>
      <input
        className="form-input"
        value={value}
        onChange={e=>onChange(e.target.value)}
        placeholder={placeholder}
        style={urdu?{fontFamily:'var(--font-urdu)',fontSize:'1rem',direction:'rtl'}:{}}
      />
    </div>
  )
}

function ImageEditCard({ label, value, onChange, onPreview }: { label:string; value:string; onChange:(v:string)=>void; onPreview:(v:string)=>void }) {
  return (
    <div className="admin2__img-card">
      <div className="admin2__img-preview-wrap">
        <img src={value} alt={label} className="admin2__img-preview"
          onError={e=>{(e.target as HTMLImageElement).src='https://via.placeholder.com/600x400?text=Invalid+URL'}} />
        <button className="admin2__img-preview-btn" onClick={()=>onPreview(value)}><Eye size={15}/> Preview</button>
      </div>
      <div className="admin2__img-fields">
        <label className="admin2__img-label">{label}</label>
        <input className="admin2__img-input" value={value} onChange={e=>onChange(e.target.value)} placeholder="Paste image URL here..." />
        <p className="admin2__img-hint">Free images: <a href="https://unsplash.com" target="_blank" rel="noreferrer">unsplash.com</a> | Upload: <a href="https://imgbb.com" target="_blank" rel="noreferrer">imgbb.com</a></p>
      </div>
    </div>
  )
}

function ImagePreviewModal({ src, onClose }: { src:string; onClose:()=>void }) {
  return (
    <>
      <motion.div className="overlay" style={{zIndex:300}} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose} />
      <motion.div
        className="admin2__preview-modal"
        initial={{ opacity: 0, scale: 0.88, x: '-50%', y: '-44%' }}
        animate={{ opacity: 1, scale: 1,    x: '-50%', y: '-50%' }}
        exit={{   opacity: 0, scale: 0.88, x: '-50%', y: '-44%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        style={{ top: '50%', left: '50%' }}
      >
        <img src={src} alt="Preview" />
        <button className="btn btn-primary admin2__preview-close" onClick={onClose}>Close</button>
      </motion.div>
    </>
  )
}
