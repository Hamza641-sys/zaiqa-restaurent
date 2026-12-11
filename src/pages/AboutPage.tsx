import ChefSection from '../components/Chef/ChefSection'
import './PageHero.css'

export default function AboutPage() {
  return (
    <main>
      <div className="page-hero page-hero--about">
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <h1 className="page-hero__urdu">ہمارے بارے میں</h1>
          <h2 className="page-hero__title">Our Story</h2>
          <p className="page-hero__desc">
            15+ years of authentic Pakistani flavors, tradition, and passion
          </p>
        </div>
      </div>
      <ChefSection />
    </main>
  )
}
