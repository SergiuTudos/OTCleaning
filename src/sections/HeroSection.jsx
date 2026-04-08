import CallButton from '../components/CallButton'

function HeroSection({ heroImage, scrubberImage }) {
  return (
    <section className="hero-section">
      <div className="container">
        <div
          className="hero-surface hero-grid"
          style={heroImage ? { backgroundImage: `url(${heroImage})` } : undefined}
        >
          <div className="hero-text">
            <p className="eyebrow">Servicii profesionale OT Cleaning</p>
            <h1>Curățenie în parcări</h1>
            <p className="hero-subtitle">
              Rapid și eficient pentru parcări subterane și industriale.
            </p>
            <CallButton className="hero-cta">Sună pentru ofertă rapidă</CallButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
