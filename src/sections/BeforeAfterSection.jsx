function BeforeAfterSection({ beforeImage, afterImage }) {
  return (
    <section className="before-after-section">
      <div className="container">
        <h2 className="section-title">Rezultatele vorbesc de la sine</h2>
        <div className="before-after-grid">
          <figure className="compare-card">
            <span className="compare-label">Înainte</span>
            {beforeImage ? (
              <img src={beforeImage} alt="Parcare înainte de curățare" loading="lazy" decoding="async" />
            ) : (
              <div className="image-placeholder">Adaugă o imagine „before” în `src/assets`</div>
            )}
          </figure>

          <figure className="compare-card">
            <span className="compare-label">După</span>
            {afterImage ? (
              <img src={afterImage} alt="Parcare după curățare" loading="lazy" decoding="async" />
            ) : (
              <div className="image-placeholder">Adaugă o imagine „after” în `src/assets`</div>
            )}
          </figure>
        </div>
      </div>
    </section>
  )
}

export default BeforeAfterSection
