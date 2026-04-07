import CallButton from '../components/CallButton'

function HeroSection({ heroImage, scrubberImage }) {
  return (
    <section
      className="hero-section"
      style={heroImage ? { backgroundImage: `linear-gradient(rgba(15, 15, 15, 0.72), rgba(15, 15, 15, 0.85)), url(${heroImage})` } : undefined}
    >
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">Servicii profesionale OT Cleaning</p>
          <h1>Curățenie în parcări</h1>
          <p className="hero-subtitle">
            Rapid și eficient pentru parcări subterane și industriale.
          </p>
          <CallButton className="hero-cta">Sună pentru ofertă rapidă</CallButton>
        </div>

        <div className="hero-media">
          {scrubberImage ? (
            <img
              src={scrubberImage}
              alt="Mașină de curățat pardoseli folosită în parcări"
              loading="eager"
              decoding="async"
            />
          ) : (
            <div className="image-placeholder">Adaugă imaginea scrubber în `src/assets`</div>
          )}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
