import { useEffect, useState } from 'react'

const PRODUCT_DETAILS = {
  'product-1': {
    id: 'p001',
    title: 'Essential Terracotta Hoodie',
    price: 85,
    starsLabel: '4.8 out of 5 stars',
    ratingSummary: '4.8/5 (124 reviews)',
    mainImage: '/images/products/p001-thumb1.jpg',
    mainAlt:
      'Essential Terracotta Hoodie — front view, worn by model in minimalist setting',
    thumbs: [
      {
        src: '/images/products/p001-thumb1.jpg',
        alt: 'Hoodie front view',
        label: 'View image 1',
      },
      {
        src: '/images/products/p001-thumb2.jpg',
        alt: 'Hoodie back detail',
        label: 'View image 2',
      },
      {
        src: '/images/products/p001-thumb3.jpg',
        alt: 'Hoodie pocket detail',
        label: 'View image 3',
      },
      {
        src: '/images/products/p001-thumb4.jpg',
        alt: 'Hoodie worn outdoors',
        label: 'View image 4',
      },
    ],
    sizeLabel: 'Size',
    sizeGroupLabel: 'Select size',
    sizes: [
      { value: 'S', label: 'S', selected: false },
      { value: 'M', label: 'M', selected: true },
      { value: 'L', label: 'L', selected: false },
      { value: 'XL', label: 'XL', selected: false },
    ],
    colors: [
      {
        value: 'terracotta',
        label: 'Terracotta (selected)',
        style: { backgroundColor: '#B5533C' },
        selected: true,
      },
      {
        value: 'black',
        label: 'Onyx Black',
        style: { backgroundColor: '#1a1a1a' },
        selected: false,
      },
      {
        value: 'stone',
        label: 'Stone Grey',
        style: { backgroundColor: '#d6d0c8', border: '1px solid #ccc' },
        selected: false,
      },
    ],
    descriptionText:
      'The Essential Terracotta Hoodie is crafted from 380gsm French Terry cotton for a substantial, premium feel. The relaxed boxy silhouette is cut from a single piece of fabric to eliminate side seams, ensuring a clean drape and long-lasting structure.',
    descriptionBullets: [
      '380gsm French Terry cotton',
      'Relaxed boxy fit — size up for an oversized look',
      'Ribbed cuffs and hem',
      'Kangaroo pocket',
      'Garment dyed for a lived-in feel',
    ],
    secondAccordionTitle: 'Size Guide',
    sizeGuideLabel: 'Size guide table',
    sizeGuideHeaders: ['Size', 'Chest (in)', 'Length (in)', 'Sleeve (in)'],
    sizeGuideRows: [
      ['S', '38–40', '27', '34'],
      ['M', '41–43', '28', '35'],
      ['L', '44–46', '29', '36'],
      ['XL', '47–49', '30', '37'],
    ],
    reviewsTitle: 'Reviews (124)',
    reviews: [
      {
        name: 'Jordan M.',
        date: 'Oct 2024',
        stars: '★★★★★',
        body: 'Absolutely love this hoodie. The weight is perfect for autumn, and the terracotta color is even more beautiful in person. Runs slightly large — I sized down and love the fit.',
      },
      {
        name: 'Priya S.',
        date: 'Sep 2024',
        stars: '★★★★☆',
        body: 'Great quality. The fabric is thick and feels premium. Ordering the Black colorway next.',
      },
    ],
    related: [
      {
        id: 'p007',
        cardId: 'related-p002',
        name: 'Classic White Tee',
        price: 35,
        image: '/images/products/p002-trousers.jpg',
        alt: 'Classic White Tee',
        page: 'product-1',
      },
      {
        id: 'p014',
        cardId: 'related-p014',
        name: 'Tailored Cargo Pant',
        price: 120,
        image: '/images/products/p014-denim.jpg',
        alt: 'Tailored Cargo Pant',
        page: 'product-2',
      },
      {
        id: 'p009',
        cardId: 'related-p009',
        name: 'Canvas Overshirt',
        price: 95,
        image: '/images/products/p009-overshirt.jpg',
        alt: 'Canvas Overshirt',
        page: 'product-1',
      },
      {
        id: 'p004',
        cardId: 'related-p004',
        name: 'Ribbed Beanie',
        price: 28,
        image: '/images/products/p004-beanie.jpg',
        alt: 'Ribbed Beanie',
        page: 'product-1',
      },
    ],
  },
  'product-2': {
    id: 'p002',
    title: 'Tailored Cargo Pant',
    price: 110,
    starsLabel: '4.9 out of 5 stars',
    ratingSummary: '4.9/5 (87 reviews)',
    mainImage: '/images/products/p002-trousers.jpg',
    mainAlt: 'Tailored Cargo Pant in charcoal grey, worn by model',
    thumbs: [
      {
        src: '/images/products/p002-trousers.jpg',
        alt: 'Front view',
        label: 'View image 1',
      },
      {
        src: '/images/products/p002-trousers.jpg',
        alt: 'Side view',
        label: 'View image 2',
      },
      {
        src: '/images/products/p002-trousers.jpg',
        alt: 'Pocket detail',
        label: 'View image 3',
      },
      {
        src: '/images/products/p002-trousers.jpg',
        alt: 'Back view',
        label: 'View image 4',
      },
    ],
    sizeLabel: 'Waist Size',
    sizeGroupLabel: 'Select waist size',
    sizes: [
      { value: '28', label: '28', selected: false },
      { value: '30', label: '30', selected: false },
      { value: '32', label: '32', selected: true },
      { value: '34', label: '34', selected: false },
      { value: '36', label: '36', selected: false },
    ],
    colors: [
      {
        value: 'charcoal',
        label: 'Charcoal (selected)',
        style: { backgroundColor: '#4a5568' },
        selected: true,
      },
      {
        value: 'sand',
        label: 'Sand',
        style: { backgroundColor: '#8c7b5a' },
        selected: false,
      },
      {
        value: 'black',
        label: 'Black',
        style: { backgroundColor: '#1a1a1a' },
        selected: false,
      },
    ],
    descriptionText:
      'The Tailored Cargo Pant reimagines utilitarian workwear in a slim-tapered silhouette made from 280gsm cotton twill. Multiple utility pockets are placed for function without adding unnecessary bulk.',
    descriptionBullets: [
      '280gsm organic cotton twill',
      'Slim-tapered leg, sits at natural waist',
      '6 pockets including 2 cargo zip pockets',
      'Adjustable waistband with metal hook',
      'Garment washed for softness',
    ],
    secondAccordionTitle: 'Size Guide',
    sizeGuideLabel: 'Trouser size guide',
    sizeGuideHeaders: ['Waist', 'Inseam (in)', 'Hip (in)'],
    sizeGuideRows: [
      ['28', '30', '36'],
      ['30', '30.5', '38'],
      ['32', '31', '40'],
      ['34', '31.5', '42'],
      ['36', '32', '44'],
    ],
    reviewsTitle: 'Reviews (87)',
    reviews: [
      {
        name: 'Marcus T.',
        date: 'Oct 2024',
        stars: '★★★★★',
        body: "Best cargo pants I've owned. The tailored cut means they look polished enough for the office, but comfortable enough for everything else.",
      },
    ],
    related: [
      {
        id: 'p001',
        cardId: 'related-p001',
        name: 'Essential Hoodie',
        price: 85,
        image: '/images/products/p001-tee.jpg',
        alt: 'Essential Hoodie',
        page: 'product-1',
      },
      {
        id: 'p013',
        cardId: 'related-p013',
        name: 'Essential Jogger',
        price: 75,
        image: '/images/products/p013-jogger.jpg',
        alt: 'Essential Jogger',
        page: 'product-2',
      },
      {
        id: 'p010',
        cardId: 'related-p010',
        name: 'Slim Chino Trousers',
        price: 95,
        image: '/images/products/p010-chinos.jpg',
        alt: 'Slim Chino',
        page: 'product-2',
      },
      {
        id: 'p014',
        cardId: 'related-p014',
        name: 'Vintage Wash Denim',
        price: 89,
        image: '/images/products/p014-denim.jpg',
        alt: 'Vintage Wash Denim',
        page: 'product-2',
      },
    ],
  },
  'product-3': {
    id: 'p003',
    title: 'Architect Canvas Tote',
    price: 120,
    starsLabel: '5 out of 5 stars',
    ratingSummary: '5.0/5 (56 reviews)',
    mainImage: '/images/products/p003-jacket.jpg',
    mainAlt: 'Architect Canvas Tote in onyx black with leather handles',
    thumbs: [
      {
        src: '/images/products/p003-jacket.jpg',
        alt: 'Front view',
        label: 'View image 1',
      },
      {
        src: '/images/products/p003-jacket.jpg',
        alt: 'Interior view',
        label: 'View image 2',
      },
      {
        src: '/images/products/p003-jacket.jpg',
        alt: 'Handle detail',
        label: 'View image 3',
      },
      {
        src: '/images/products/p003-jacket.jpg',
        alt: 'Size reference',
        label: 'View image 4',
      },
    ],
    sizeLabel: 'Size',
    sizeGroupLabel: 'Select size',
    sizes: [{ value: 'OS', label: 'One Size', selected: true }],
    colors: [
      {
        value: 'black',
        label: 'Onyx Black (selected)',
        style: { backgroundColor: '#1a1a1a' },
        selected: true,
      },
      {
        value: 'natural',
        label: 'Natural',
        style: { backgroundColor: '#f5f1ec', border: '1px solid #ccc' },
        selected: false,
      },
      {
        value: 'tan',
        label: 'Tan',
        style: { backgroundColor: '#8c7b5a' },
        selected: false,
      },
    ],
    descriptionText:
      'The Architect Canvas Tote is built from 16oz waxed canvas with saddle-leather handles and base reinforcement. Large enough for a 15" laptop, designed to look better with age.',
    descriptionBullets: [
      '16oz waxed canvas exterior',
      'Full-grain saddle leather handles and base reinforcement',
      'Interior laptop sleeve (fits up to 15")',
      '2 interior pockets + 1 zip pocket',
      'Dimensions: 16"W × 14"H × 6"D',
    ],
    secondAccordionTitle: 'Care & Materials',
    careText:
      'Spot clean only with a damp cloth. Re-wax annually with canvas wax to maintain weather resistance. The leather will develop a natural patina over time — this is intentional.',
    reviewsTitle: 'Reviews (56)',
    reviews: [
      {
        name: 'Sasha K.',
        date: 'Nov 2024',
        stars: '★★★★★',
        body: 'This bag is an absolute workhorse. I take it everywhere — office, market, weekend trips. The canvas feels incredibly durable.',
      },
    ],
    related: [
      {
        id: 'p012',
        cardId: 'related-p012',
        name: 'Structured Canvas Tote',
        price: 145,
        image: '/images/products/p012-tote.jpg',
        alt: 'Structured Canvas Tote',
        page: 'product-3',
      },
      {
        id: 'p006',
        cardId: 'related-p006',
        name: 'Essential Crossbody Bag',
        price: 85,
        image: '/images/products/p006-bag.jpg',
        alt: 'Crossbody Bag',
        page: 'product-3',
      },
      {
        id: 'p001',
        cardId: 'related-p001',
        name: 'Essential Hoodie',
        price: 85,
        image: '/images/products/p001-tee.jpg',
        alt: 'Heavyweight Hoodie',
        page: 'product-1',
      },
      {
        id: 'p004',
        cardId: 'related-p004',
        name: 'Ribbed Beanie',
        price: 28,
        image: '/images/products/p004-beanie.jpg',
        alt: 'Ribbed Beanie',
        page: 'product-1',
      },
    ],
  },
}

function ProductDetailPage({
  productKey,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  const product = PRODUCT_DETAILS[productKey] || PRODUCT_DETAILS['product-1']
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    setQuantity(1)
  }, [productKey])

  const defaultSize =
    (product.sizes.find((s) => s.selected) || product.sizes[0]).value
  const defaultColor =
    (product.colors.find((c) => c.selected) || product.colors[0]).value
  const saved = isInWishlist(product.id)

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <main id="main-content" className="page-content">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#home" onClick={(e) => handleNav(e, 'home')}>
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a href="#shop" onClick={(e) => handleNav(e, 'shop')}>
            Shop
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.title}</span>
        </nav>

        <div className="product-layout" id="product-layout">
          <div className="gallery" id="product-gallery">
            <div className="gallery-main" id="gallery-main">
              <img
                src={product.mainImage}
                alt={product.mainAlt}
                id="gallery-main-img"
              />
            </div>

            <div className="gallery-thumbs" id="gallery-thumbs">
              {product.thumbs.map((thumb, index) => (
                <button
                  type="button"
                  key={thumb.label}
                  className={`gallery-thumb${index === 0 ? ' active' : ''}`}
                  data-action="gallery-swap"
                  data-src={thumb.src}
                  aria-label={thumb.label}
                >
                  <img src={thumb.src} alt={thumb.alt} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-info" id="product-info">
            <h1 className="product-title" id="product-title">
              {product.title}
            </h1>

            <div className="product-price-row">
              <span className="product-price" id="product-price">
                {formatMoney(product.price)}
              </span>
              <div className="product-rating">
                <span className="stars" aria-label={product.starsLabel}>
                  ★★★★★
                </span>
                <span>{product.ratingSummary}</span>
              </div>
            </div>

            {currencyNotice && (
              <p
                className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
              >
                {currencyNotice}
              </p>
            )}

            <div className="product-stock stock-status">
              <span className="stock-dot in-stock"></span>
              <span id="product-stock-text">In Stock</span>
            </div>

            <div className="option-section" id="size-section">
              <span className="option-label">{product.sizeLabel}</span>
              <div
                className="size-selector"
                id="size-selector"
                role="group"
                aria-label={product.sizeGroupLabel}
              >
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size.value}
                    className={`size-btn${size.selected ? ' selected' : ''}`}
                    data-size={size.value}
                    data-action="select-size"
                    data-product-id={product.id}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-section" id="color-section">
              <span className="option-label">Color</span>
              <div
                className="color-selector"
                id="color-selector"
                role="group"
                aria-label="Select color"
              >
                {product.colors.map((color) => (
                  <button
                    type="button"
                    key={color.value}
                    className={`color-btn${color.selected ? ' selected' : ''}`}
                    style={color.style}
                    aria-label={color.label}
                    data-action="select-color"
                    data-color={color.value}
                    data-product-id={product.id}
                  ></button>
                ))}
              </div>
            </div>

            <div className="quantity-section" id="quantity-section">
              <div className="quantity-stepper" id="quantity-stepper">
                <button
                  type="button"
                  className="qty-btn"
                  id="qty-minus"
                  data-action="qty-decrease"
                  data-product-id={product.id}
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span
                  className="qty-display"
                  id="qty-display"
                  aria-live="polite"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  className="qty-btn"
                  id="qty-plus"
                  data-action="qty-increase"
                  data-product-id={product.id}
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="product-actions" id="product-actions">
              <button
                type="button"
                className="btn-add-to-cart"
                id="btn-add-to-cart"
                data-action="add-to-cart"
                data-product-id={product.id}
                onClick={() =>
                  onAddToCart(
                    {
                      id: product.id,
                      name: product.title,
                      price: product.price,
                      image: product.mainImage,
                      quantity: 1,
                      size: defaultSize,
                      color: defaultColor,
                    },
                    quantity
                  )
                }
              >
                🛍 Add to Cart
              </button>

              <button
                type="button"
                className={`btn-add-wishlist${saved ? ' saved' : ''}`}
                id="btn-add-wishlist"
                data-action="toggle-wishlist"
                data-product-id={product.id}
                aria-pressed={saved}
                aria-label={`${saved ? 'Remove ' : 'Add '}product from wishlist`}
                onClick={() =>
                  onToggleWishlist({
                    id: product.id,
                    name: product.title,
                    price: product.price,
                    image: product.mainImage,
                    quantity: 1,
                    size: defaultSize,
                    color: defaultColor,
                  })
                }
              >
                {saved ? '♥' : '♡'}
              </button>
            </div>

            <div className="info-accordion" id="info-accordion">
              <div className="accordion-item" id="accordion-description">
                <div className="accordion-header">
                  <span>Description</span>
                  <span className="accordion-chevron" aria-hidden="true">
                    ∨
                  </span>
                </div>
                <div className="accordion-body">
                  <p>{product.descriptionText}</p>
                  <ul>
                    {product.descriptionBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="accordion-item" id="accordion-size-guide">
                <div className="accordion-header">
                  <span>{product.secondAccordionTitle}</span>
                  <span className="accordion-chevron" aria-hidden="true">
                    ∨
                  </span>
                </div>
                <div className="accordion-body">
                  {product.careText ? (
                    <p>{product.careText}</p>
                  ) : (
                    <table
                      className="size-guide-table"
                      aria-label={product.sizeGuideLabel}
                    >
                      <thead>
                        <tr>
                          {product.sizeGuideHeaders.map((header) => (
                            <th scope="col" key={header}>
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {product.sizeGuideRows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, idx) => (
                              <td key={idx}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              <div className="accordion-item" id="accordion-reviews">
                <div className="accordion-header">
                  <span>{product.reviewsTitle}</span>
                  <span className="accordion-chevron" aria-hidden="true">
                    ∨
                  </span>
                </div>
                <div className="accordion-body">
                  {product.reviews.map((review) => (
                    <div className="review-item" key={review.name}>
                      <div className="review-header">
                        <span className="reviewer-name">{review.name}</span>
                        <span className="review-date">{review.date}</span>
                      </div>
                      <div className="star-rating">{review.stars}</div>
                      <p className="review-body">{review.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <section
          className="related-section"
          id="related-products"
          aria-label="Related products"
        >
          <h2>You May Also Like</h2>
          <div className="related-grid" id="related-grid">
            {product.related.map((rel) => {
              const relSaved = isInWishlist(rel.id)
              return (
                <article
                  className="product-card"
                  id={rel.cardId}
                  key={rel.cardId}
                >
                  <div className="product-card-image">
                    <img src={rel.image} alt={rel.alt} />
                    <button
                      type="button"
                      className={`btn-wishlist${relSaved ? ' saved' : ''}`}
                      data-action="toggle-wishlist"
                      data-product-id={rel.id}
                      aria-pressed={relSaved}
                      aria-label={`${relSaved ? 'Remove ' : 'Add '}product from wishlist`}
                      onClick={() =>
                        onToggleWishlist({
                          id: rel.id,
                          name: rel.name,
                          price: rel.price,
                          image: rel.image,
                          quantity: 1,
                          size: 'OS',
                          color: '',
                        })
                      }
                    >
                      {relSaved ? '♥' : '🤍'}
                    </button>
                  </div>
                  <div className="product-card-body">
                    <h3 className="product-card-name">
                      <a
                        href={`#${rel.page}`}
                        onClick={(e) => handleNav(e, rel.page)}
                      >
                        {rel.name}
                      </a>
                    </h3>
                    <div className="product-card-price">
                      <span className="price-current">
                        {formatMoney(rel.price)}
                      </span>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}

export default ProductDetailPage
