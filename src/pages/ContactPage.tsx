import ContactSection from '../components/Contact/ContactSection'
import './PageHero.css'

export default function ContactPage() {
  return (
    <main>
      <div className="page-hero page-hero--contact">
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <h1 className="page-hero__urdu">رابطہ کریں</h1>
          <h2 className="page-hero__title">Contact Us</h2>
          <p className="page-hero__desc">
            We'd love to hear from you — questions, feedback, or just to say سلام!
          </p>
        </div>
      </div>
      <ContactSection />
    </main>
  )
}
