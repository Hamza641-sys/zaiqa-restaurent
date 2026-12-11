import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, Phone, CheckCircle, Loader } from 'lucide-react'
import { createReservation } from '../../firebase/firestore'
import toast from 'react-hot-toast'
import './Reservation.css'

const timeSlots = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '5:00 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM', '10:00 PM',
]

export default function ReservationSection() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.guestName || !form.guestPhone || !form.date || !form.time) {
      toast.error('Please fill in all required fields')
      return
    }
    setLoading(true)
    try {
      await createReservation({
        ...form,
        guests: parseInt(form.guests),
        status: 'pending',
      })
      setSuccess(true)
      toast.success('Table reserved! We will confirm via phone.', { duration: 5000 })
    } catch {
      toast.error('Could not complete reservation. Please call us.')
    } finally {
      setLoading(false)
    }
  }

  // Min date = today
  const today = new Date().toISOString().split('T')[0]

  return (
    <section className="reservation-section section-padding" id="reservation">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Book a Table</span>
          <h2 className="section-title">Reserve Your <span className="text-gradient">Perfect Seat</span></h2>
          <p className="section-desc">
            Secure your table in advance and enjoy a seamless dining experience at ذائقہ.
          </p>
          <div className="divider" />
        </div>

        <div className="reservation__layout">
          {/* Info Panel */}
          <motion.div
            className="reservation__info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="reservation__info-header">
              <h3>Dining Information</h3>
              <p className="reservation__info-urdu">ذائقہ ریستوران میں خوش آمدید</p>
            </div>

            <div className="reservation__info-items">
              <div className="reservation__info-item">
                <Clock size={22} />
                <div>
                  <strong>Opening Hours</strong>
                  <p>Monday – Sunday: 11:00 AM – 11:00 PM</p>
                </div>
              </div>
              <div className="reservation__info-item">
                <Users size={22} />
                <div>
                  <strong>Group Bookings</strong>
                  <p>Large party? Call us for special arrangements.</p>
                </div>
              </div>
              <div className="reservation__info-item">
                <Phone size={22} />
                <div>
                  <strong>Reservations Hotline</strong>
                  <p>0333-5977007 / 0336-9000480</p>
                </div>
              </div>
            </div>

            <div className="reservation__highlight">
              <span className="reservation__highlight-urdu">گھر جیسا ذائقہ</span>
              <p>"Home-like taste, restaurant-like ambiance. Every visit is a celebration."</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="reservation__form-wrap"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {success ? (
              <div className="reservation__success">
                <CheckCircle size={64} />
                <h3>Reservation Confirmed!</h3>
                <p>Thank you, <strong>{form.guestName}</strong>! Your table for {form.guests} has been reserved for <strong>{form.date}</strong> at <strong>{form.time}</strong>.</p>
                <p>We'll call you at <strong>{form.guestPhone}</strong> to confirm.</p>
                <button className="btn btn-primary" onClick={() => setSuccess(false)}>
                  Make Another Reservation
                </button>
              </div>
            ) : (
              <form className="reservation__form" onSubmit={handleSubmit}>
                <h3 className="reservation__form-title">Complete Your Reservation</h3>

                <div className="reservation__form-grid">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" type="text" name="guestName" value={form.guestName} onChange={handleChange} placeholder="Your name" required />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input className="form-input" type="tel" name="guestPhone" value={form.guestPhone} onChange={handleChange} placeholder="03XX-XXXXXXX" required />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email (optional)</label>
                    <input className="form-input" type="email" name="guestEmail" value={form.guestEmail} onChange={handleChange} placeholder="your@email.com" />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Number of Guests *</label>
                    <select className="form-select" name="guests" value={form.guests} onChange={handleChange} required>
                      {[1,2,3,4,5,6,7,8,10,12,15,20].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <Calendar size={14} style={{ display: 'inline', marginRight: '5px' }} />
                      Date *
                    </label>
                    <input className="form-input" type="date" name="date" value={form.date} onChange={handleChange} min={today} required />
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <Clock size={14} style={{ display: 'inline', marginRight: '5px' }} />
                      Time *
                    </label>
                    <select className="form-select" name="time" value={form.time} onChange={handleChange} required>
                      <option value="">Select a time</option>
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Special Requests</label>
                  <textarea className="form-textarea" name="specialRequests" value={form.specialRequests} onChange={handleChange} placeholder="Dietary requirements, occasion, seating preferences..." rows={3} />
                </div>

                <button type="submit" className="btn btn-primary reservation__submit" disabled={loading}>
                  {loading ? <><Loader size={18} className="spin" /> Reserving...</> : <><Calendar size={18} /> Reserve My Table</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
