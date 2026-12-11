import ReservationSection from '../components/Reservation/ReservationSection'
import './PageHero.css'

export default function ReservationPage() {
  return (
    <main>
      <div className="page-hero page-hero--reservation">
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <h1 className="page-hero__urdu">میز بک کریں</h1>
          <h2 className="page-hero__title">Reserve a Table</h2>
          <p className="page-hero__desc">
            Secure your seat for a perfect dining experience at ذائقہ
          </p>
        </div>
      </div>
      <ReservationSection />
    </main>
  )
}
