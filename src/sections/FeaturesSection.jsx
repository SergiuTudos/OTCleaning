import cleanFacilityImage from '../assets/clean-facility.png'
import cleanGarageImage from '../assets/clean-garage.png'
import cleanIndustrialImage from '../assets/clean-industrial.png'

const featureItems = [
  {
    title: 'Curățenie parcări subterane',
    text: 'Îndepărtăm eficient praful, urmele de trafic și petele, pentru un aspect curat și sigur.',
    image: cleanGarageImage,
  },
  {
    title: 'Curățenie spații industriale',
    text: 'Intervenții profesionale pentru hale și zone tehnice, cu utilaje potrivite suprafețelor mari.',
    image: cleanIndustrialImage,
  },
  {
    title: 'Întreținere periodică',
    text: 'Planuri recurente de curățenie, astfel încât spațiul să rămână impecabil constant.',
    image: cleanFacilityImage,
  },
]

function FeaturesSection() {
  return (
    <section className="features-section">
      <div className="container">
        <h2 className="section-title">Servicii</h2>
        <div className="feature-grid">
          {featureItems.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <img
                src={feature.image}
                alt={feature.title}
                className="feature-image"
                loading="lazy"
                decoding="async"
              />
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
