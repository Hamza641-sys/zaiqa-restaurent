import MenuSection from '../components/Menu/MenuSection'
import './PageHero.css'

export default function MenuPage() {
  return (
    <main>
      <div className="page-hero page-hero--menu">
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <h1 className="page-hero__urdu">ہمارا مینو</h1>
          <h2 className="page-hero__title">Our Full Menu</h2>
          <p className="page-hero__desc">
            Every dish crafted fresh daily with the finest Pakistani ingredients
          </p>
        </div>
      </div>
      <MenuSection />
    </main>
  )
}
