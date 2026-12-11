import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Mail, Send, CheckCircle, Loader } from 'lucide-react'
import { sendContactMessage } from '../../firebase/firestore'
import toast from 'react-hot-toast'
import './Contact.css'

export default function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.message) {
      toast.error('Please fill in name, phone, and message')
      return
    }
    setLoading(true)
    try {
      await sendContactMessage(form)
      setSent(true)
      toast.success('Message sent! We\'ll get back to you soon.')
    } catch {
      toast.error('Failed to send. Please call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">We'd Love to <span className="text-gradient">Hear From You</span></h2>
          <p className="section-desc">
            Questions, feedback, or just want to say سلام? We're always happy to hear from you.
          </p>
          <div className="divider" />
        </div>

        <div className="contact__layout">
          {/* Info Cards */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {[
              {
                icon: <Phone size={26} />,
                title: 'Call Us',
                lines: ['0333-5977007', '0336-9000480'],
                action: 'tel:03335977007',
                actionLabel: 'Call Now',
              },
              {
                icon: <MapPin size={26} />,
                title: 'Find Us',
                lines: ['ذوالفقیف حسون', 'Pakistan'],
                action: 'https://maps.google.com',
                actionLabel: 'Get Directions',
              },
              {
                icon: <Clock size={26} />,
                title: 'Opening Hours',
                lines: ['Mon – Sun', '11:00 AM – 11:00 PM'],
                action: null,
                actionLabel: null,
              },
              {
                icon: <Mail size={26} />,
                title: 'Email Us',
                lines: ['info@zaiqarestaurant.pk'],
                action: 'mailto:info@zaiqarestaurant.pk',
                actionLabel: 'Send Email',
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                className="contact__card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="contact__card-icon">{card.icon}</div>
                <h4>{card.title}</h4>
                {card.lines.map((line, j) => (
                  <p key={j} className={j === 0 ? 'contact__card-main' : 'contact__card-sub'}>{line}</p>
                ))}
                {card.action && (
                  <a href={card.action} className="contact__card-link" target={card.action.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    {card.actionLabel} →
                  </a>
                )}
              </motion.div>
            ))}

            {/* Map embed */}
            <div className="contact__map">
              <iframe
                title="Zaiqa Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212647.49885685783!2d73.00647!3d33.72148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6789f3d5e35b1127!2sIslamabad!5e0!3m2!1sen!2s!4v1703001234567"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="contact__form-wrap"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {sent ? (
              <div className="contact__sent">
                <CheckCircle size={64} />
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll respond within 24 hours.</p>
                <button className="btn btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <h3 className="contact__form-title">Send a Message</h3>

                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input className="form-input" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
                </div>

                <div className="contact__form-row">
                  <div className="form-group">
                    <label className="form-label">Phone *</label>
                    <input className="form-input" type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="03XX-XXXXXXX" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="optional" />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Your question, feedback, or message..." rows={5} required />
                </div>

                <button type="submit" className="btn btn-primary contact__submit" disabled={loading}>
                  {loading ? <><Loader size={18} className="spin" /> Sending...</> : <><Send size={18} /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
