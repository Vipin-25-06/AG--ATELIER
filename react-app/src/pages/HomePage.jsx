const NEW_ARRIVALS = [
  {
    id: 'p001',
    name: 'Heavyweight Boxy Tee',
    price: 85,
    image: '/images/products/p001-tee.jpg',
    alt: 'Heavyweight Boxy Tee in olive green, minimalist cut',
    stars: '★★★★☆',
    starsLabel: '4.5 out of 5 stars',
    rating: '4.5',
    page: 'product-1',
    defaultHeart: '🤍',
  },
  {
    id: 'p002',
    name: 'Tailored Wide-Leg Trousers',
    price: 145,
    image: '/images/products/p002-trousers.jpg',
    alt: 'Tailored Wide-Leg Trousers in black, high-waist silhouette',
    stars: '★★★★★',
    starsLabel: '4.8 out of 5 stars',
    rating: '4.8',
    page: 'product-2',
    defaultHeart: '🤍',
  },
  {
    id: 'p003',
    name: 'Technical Bomber Jacket',
    price: 220,
    image: '/images/products/p003-jacket.jpg',
    alt: 'Technical Bomber Jacket in sage green, modern utility style',
    stars: '★★★★☆',
    starsLabel: '4.7 out of 5 stars',
    rating: '4.7',
    page: 'product-3',
    defaultHeart: '♡',
    imageLink: false,
  },
  {
    id: 'p004',
    name: 'Ribbed Knit Beanie',
    price: 45,
    image: '/images/products/p004-beanie.jpg',
    alt: 'Ribbed Knit Beanie in warm rust orange',
    stars: '★★★★☆',
    starsLabel: '4.6 out of 5 stars',
    rating: '4.6',
    page: 'shop',
    defaultHeart: '🤍',
    imageLink: false,
  },
  {
    id: 'p005',
    name: 'Oversized Poplin Shirt',
    price: 110,
    image: '/images/products/p005-shirt.jpg',
    alt: 'Oversized Poplin Shirt in crisp white, relaxed fit',
    stars: '★★★★☆',
    starsLabel: '4.4 out of 5 stars',
    rating: '4.4',
    page: 'shop',
    defaultHeart: '🤍',
    imageLink: false,
  },
  {
    id: 'p006',
    name: 'Essential Crossbody Bag',
    price: 85,
    image: '/images/products/p006-bag.jpg',
    alt: 'Essential Crossbody Bag in black canvas',
    stars: '★★★★★',
    starsLabel: '5 out of 5 stars',
    rating: '5.0',
    page: 'shop',
    defaultHeart: '🤍',
    imageLink: false,
  },
]

function HomePage({
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function handleNewsletterSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
    }
  }

  return (
    <main id="main-content" className="page-content">
      <div id="logout-toast" className="toast" hidden>
        You have been logged out
      </div>

      {/* HERO SECTION */}
      <section className="hero" id="hero" aria-label="Hero banner">
        <img
          src="/images/banners/hero-bg.jpg"
          alt="Couple walking in stylish minimal outfits on a city street"
          className="hero-bg"
          id="hero-bg-img"
        />
        <div className="hero-overlay" aria-hidden="true"></div>
        <div className="hero-content">
          <h1 className="hero-title" id="hero-title">
            Essentials for the
            <br />
            Modern Wardrobe
          </h1>
          <p className="hero-subtitle" id="hero-subtitle">
            Curated essentials for the modern minimalist.
          </p>
          <a
            href="#shop"
            className="btn btn-primary"
            id="hero-cta"
            onClick={(e) => handleNav(e, 'shop')}
          >
            Shop Now →
          </a>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section
        className="categories-section section"
        id="categories"
        aria-label="Shop by category"
      >
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" id="categories-title">
              Shop by Category
            </h2>
          </div>

          <div className="categories-grid" id="categories-grid">
            <a
              href="#shop"
              className="category-card"
              id="cat-men"
              aria-label="Shop Men's collection"
              onClick={(e) => handleNav(e, 'shop')}
            >
              <img
                src="/images/banners/cat-men.jpg"
                alt="Men's clothing category — casual and formal wear"
              />
              <div className="category-card-overlay">
                <span className="category-card-name">Men</span>
              </div>
            </a>

            <a
              href="#shop"
              className="category-card"
              id="cat-women"
              aria-label="Shop Women's collection"
              onClick={(e) => handleNav(e, 'shop')}
            >
              <img
                src="/images/banners/cat-women.jpg"
                alt="Women's clothing category — modern minimalist styles"
              />
              <div className="category-card-overlay">
                <span className="category-card-name">Women</span>
              </div>
            </a>

            <a
              href="#shop"
              className="category-card"
              id="cat-kids"
              aria-label="Shop Kids' collection"
              onClick={(e) => handleNav(e, 'shop')}
            >
              <img
                src="/images/banners/cat-kids.jpg"
                alt="Kids' clothing category — comfortable and playful styles"
              />
              <div className="category-card-overlay">
                <span className="category-card-name">Kids</span>
              </div>
            </a>

            <a
              href="#shop"
              className="category-card"
              id="cat-accessories"
              aria-label="Shop Accessories"
              onClick={(e) => handleNav(e, 'shop')}
            >
              <img
                src="/images/banners/cat-accessories.jpg"
                alt="Accessories category — bags, belts, and more"
              />
              <div className="category-card-overlay">
                <span className="category-card-name">Accessories</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="section" id="new-arrivals" aria-label="New arrivals">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" id="arrivals-title">
              New Arrivals
            </h2>
            <a
              href="#shop"
              className="view-all-link"
              id="view-all-arrivals"
              onClick={(e) => handleNav(e, 'shop')}
            >
              View All →
            </a>
          </div>

          {currencyNotice && (
            <p
              className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
            >
              {currencyNotice}
            </p>
          )}

          <div className="products-grid" id="arrivals-grid">
            {NEW_ARRIVALS.map((product) => {
              const saved = isInWishlist(product.id)
              return (
                <article
                  className="product-card"
                  id={`card-${product.id}`}
                  key={product.id}
                >
                  <div className="product-card-image">
                    {product.imageLink !== false ? (
                      <a
                        href={`#${product.page}`}
                        aria-label={`View ${product.name}`}
                        onClick={(e) => handleNav(e, product.page)}
                      >
                        <img src={product.image} alt={product.alt} />
                      </a>
                    ) : (
                      <img src={product.image} alt={product.alt} />
                    )}

                    <button
                      type="button"
                      className={`btn-wishlist${saved ? ' saved' : ''}`}
                      data-action="toggle-wishlist"
                      data-product-id={product.id}
                      aria-pressed={saved}
                      aria-label={`${saved ? 'Remove ' : 'Add '}product from wishlist`}
                      onClick={() =>
                        onToggleWishlist({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          quantity: 1,
                          size: 'OS',
                          color: '',
                        })
                      }
                    >
                      {saved ? '♥' : product.defaultHeart}
                    </button>
                  </div>

                  <div className="product-card-body">
                    <h3 className="product-card-name">
                      <a
                        href={`#${product.page}`}
                        onClick={(e) => handleNav(e, product.page)}
                      >
                        {product.name}
                      </a>
                    </h3>
                    <div className="product-card-rating">
                      <span className="stars" aria-label={product.starsLabel}>
                        {product.stars}
                      </span>
                      <span className="rating-value">{product.rating}</span>
                    </div>
                    <div className="product-card-price">
                      <span className="price">{formatMoney(product.price)}</span>
                    </div>
                    <button
                      type="button"
                      className="btn-add-cart"
                      data-action="add-to-cart"
                      data-product-id={product.id}
                      onClick={() =>
                        onAddToCart(
                          {
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.image,
                            quantity: 1,
                            size: 'OS',
                            color: '',
                          },
                          1
                        )
                      }
                    >
                      🛍 Add to Cart
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURES / BENEFITS STRIP */}
      <section className="features-strip" id="features" aria-label="Store benefits">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item" id="feature-shipping">
              <span className="feature-icon" aria-hidden="true">
                🚚
              </span>
              <h3 className="feature-title">Free Shipping</h3>
              <p className="feature-text">
                On all domestic orders over {formatMoney(200)}.
              </p>
            </div>

            <div className="feature-item" id="feature-returns">
              <span className="feature-icon" aria-hidden="true">
                ↩️
              </span>
              <h3 className="feature-title">Easy Returns</h3>
              <p className="feature-text">30-day hassle-free return policy.</p>
            </div>

            <div className="feature-item" id="feature-payment">
              <span className="feature-icon" aria-hidden="true">
                🔒
              </span>
              <h3 className="feature-title">Secure Payment</h3>
              <p className="feature-text">Your data is always protected.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section
        className="newsletter-section"
        id="newsletter"
        aria-label="Newsletter sign-up"
      >
        <div className="container">
          <h2 id="newsletter-title">Join the Inner Circle</h2>
          <p>Get early access to new arrivals and exclusive member offers.</p>
          <form
            className="newsletter-form"
            id="newsletter-form"
            onSubmit={handleNewsletterSubmit}
          >
            <input
              type="email"
              id="newsletter-email"
              name="email"
              placeholder="Your email address"
              required
              aria-label="Email address for newsletter"
            />
            <button type="submit" className="btn btn-primary" id="newsletter-submit">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default HomePage
