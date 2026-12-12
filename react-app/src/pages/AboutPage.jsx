function AboutPage({ onNavigate }) {
  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <main id="main-content" className="page-content">
      <section className="about-hero" id="about-hero" aria-label="About us hero">
        <div className="container">
          <p className="about-hero-eyebrow">Our Story</p>
          <h1 id="about-hero-title">
            Clothing made with intention,
            <br />
            worn with purpose.
          </h1>
          <p id="about-hero-subtitle">
            AG ATELIER was founded on a simple belief: that exceptional clothing
            should be accessible to everyone who values quality over quantity.
          </p>
        </div>
      </section>

      <section
        id="brand-story"
        aria-label="Brand story"
        style={{ paddingBottom: 0 }}
      >
        <div className="container">
          <div className="about-story-layout" id="story-layout-1">
            <div className="about-story-image" id="story-image-1">
              <img
                src="/images/banners/cat-men.jpg"
                alt="Founder sketching clothing designs at a clean studio desk"
              />
            </div>
            <div className="about-story-text" id="story-text-1">
              <p className="eyebrow">Founded 2018</p>
              <h2>A wardrobe built on fewer, better pieces.</h2>
              <p>
                AG ATELIER started as a reaction to fast fashion — the endless
                churn of cheap trends that fall apart after a single season. We
                wanted to create a different kind of clothing brand: one that
                obsesses over fabric, fit, and longevity.
              </p>
              <p>
                Our first collection of six essential pieces sold out in 48
                hours. Since then, we&apos;ve remained deliberately small,
                releasing only 2-3 collections per year to ensure every piece is
                exactly right.
              </p>
              <a
                href="#shop"
                className="btn btn-secondary"
                id="story-cta-1"
                onClick={(e) => handleNav(e, 'shop')}
              >
                Shop the Collection
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="stats-section"
        id="stats-section"
        aria-label="Brand statistics"
      >
        <div className="container">
          <div className="stats-grid" id="stats-grid">
            <div className="stat-item">
              <p className="stat-number" id="stat-products">
                200+
              </p>
              <p className="stat-label">Products Crafted</p>
            </div>
            <div className="stat-item">
              <p className="stat-number" id="stat-customers">
                50K+
              </p>
              <p className="stat-label">Happy Customers</p>
            </div>
            <div className="stat-item">
              <p className="stat-number" id="stat-countries">
                38
              </p>
              <p className="stat-label">Countries Shipped To</p>
            </div>
            <div className="stat-item">
              <p className="stat-number" id="stat-rating">
                4.9★
              </p>
              <p className="stat-label">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="values-section"
        id="values-section"
        aria-label="Our values"
      >
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <p
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-primary-mid)',
                marginBottom: '0.75rem',
              }}
            >
              What We Stand For
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--text-3xl)',
                fontWeight: 600,
                color: 'var(--color-onyx)',
              }}
              id="values-title"
            >
              Our Values
            </h2>
          </div>
          <div className="values-grid" id="values-grid">
            <div className="value-card" id="value-quality">
              <div className="value-icon" aria-hidden="true">
                🧵
              </div>
              <h3 className="value-title">Uncompromising Quality</h3>
              <p className="value-text">
                Every fabric is sourced directly from mills we&apos;ve vetted in
                person. We reject up to 30% of fabric rolls that don&apos;t meet
                our standards.
              </p>
            </div>
            <div className="value-card" id="value-sustainability">
              <div className="value-icon" aria-hidden="true">
                🌱
              </div>
              <h3 className="value-title">Sustainable Practice</h3>
              <p className="value-text">
                We use organic and recycled materials wherever possible. Our
                packaging is 100% recycled and our manufacturing partners are
                fair-trade certified.
              </p>
            </div>
            <div className="value-card" id="value-design">
              <div className="value-icon" aria-hidden="true">
                ✏️
              </div>
              <h3 className="value-title">Timeless Design</h3>
              <p className="value-text">
                We don&apos;t chase trends. Every piece is designed to be worn
                for years, becoming better with age as it takes on the shape of
                its wearer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        style={{
          paddingBlock: 'var(--space-16)',
          textAlign: 'center',
          background: 'var(--color-onyx)',
        }}
        id="about-cta"
        aria-label="Shop now call to action"
      >
        <div className="container">
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'var(--text-3xl)',
              color: 'var(--color-white)',
              marginBottom: 'var(--space-4)',
            }}
            id="about-cta-title"
          >
            Start your wardrobe reset.
          </h2>
          <p
            style={{
              fontSize: 'var(--text-base)',
              color: 'rgba(255,255,255,0.7)',
              marginBottom: 'var(--space-8)',
            }}
            id="about-cta-subtitle"
          >
            Fewer pieces. Higher quality. More you.
          </p>
          <a
            href="#shop"
            className="btn btn-primary"
            id="about-cta-btn"
            onClick={(e) => handleNav(e, 'shop')}
          >
            Shop All Products
          </a>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
