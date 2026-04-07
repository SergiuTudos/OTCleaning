const featureItems = [
  {
    title: 'Curățenie profesională',
    text: 'Rezultate impecabile pentru suprafețe mari, cu atenție la detalii și standarde ridicate.',
  },
  {
    title: 'Echipamente performante',
    text: 'Utilizăm utilaje moderne pentru curățare eficientă, sigură și constantă.',
  },
  {
    title: 'Rapid și eficient',
    text: 'Intervenim prompt și optimizăm timpul de execuție pentru a reduce întreruperile.',
  },
]

function FeaturesSection() {
  return (
    <section className="features-section">
      <div className="container">
        <h2 className="section-title">De ce OT Cleaning</h2>
        <div className="feature-grid">
          {featureItems.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
