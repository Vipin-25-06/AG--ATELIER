import { useState } from 'react'

const BASE_SHOP_PRODUCTS = [
  {
    id: 'p001',
    name: 'Heavyweight Essential Hoodie',
    price: 85,
    image: '/images/products/p001-tee.jpg',
    alt: 'Heavyweight Essential Hoodie in cream',
    stars: '★★★★★',
    rating: 4.8,
    ratingText: '4.8',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p002',
    name: 'Tactical Cargo Pant',
    price: 110,
    image: '/images/products/p002-trousers.jpg',
    alt: 'Tactical Cargo Pants in grey',
    stars: '★★★★★',
    rating: 4.9,
    ratingText: '4.9',
    page: 'product-2',
    origin: 'atelier',
  },
  {
    id: 'p007',
    name: 'Abstract Studio Tee',
    price: 35,
    originalPrice: 45,
    badgeType: 'sale',
    badgeText: 'SALE',
    image: '/images/products/p007-studio-tee.jpg',
    alt: 'Abstract Studio Tee in white with graphic print',
    stars: '★★★★☆',
    rating: 4.5,
    ratingText: '4.5',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p008',
    name: 'Architect Canvas Tote',
    price: 60,
    image: '/images/products/p003-jacket.jpg',
    alt: 'Architect Canvas Tote bag in black',
    stars: '★★★★★',
    rating: 5.0,
    ratingText: '5.0',
    page: 'product-3',
    origin: 'atelier',
  },
  {
    id: 'p004',
    name: 'Ribbed Knit Beanie',
    price: 40,
    image: '/images/products/p004-beanie.jpg',
    alt: 'Ribbed Knit Beanie in rust brown',
    stars: '★★★★☆',
    rating: 4.7,
    ratingText: '4.7',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p009',
    name: 'Linen Overshirt',
    price: 125,
    image: '/images/products/p009-overshirt.jpg',
    alt: 'Linen Overshirt in natural',
    stars: '★★★★★',
    rating: 4.9,
    ratingText: '4.9',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p010',
    name: 'Slim Chino Trousers',
    price: 95,
    image: '/images/products/p010-chinos.jpg',
    alt: 'Slim Chino Trousers in stone',
    stars: '★★★★☆',
    rating: 4.3,
    ratingText: '4.3',
    page: 'product-2',
    origin: 'atelier',
  },
  {
    id: 'p011',
    name: 'Mock Neck Knit Sweater',
    price: 135,
    badgeType: 'new',
    badgeText: 'NEW',
    image: '/images/products/p011-knit-sweater.jpg',
    alt: 'Mock Neck Knit Sweater in cream',
    stars: '★★★★★',
    rating: 4.9,
    ratingText: '4.9',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p012',
    name: 'Structured Canvas Tote',
    price: 145,
    image: '/images/products/p012-tote.jpg',
    alt: 'Structured Canvas Tote in natural',
    stars: '★★★★☆',
    rating: 4.6,
    ratingText: '4.6',
    page: 'product-3',
    origin: 'atelier',
  },
  {
    id: 'p013',
    name: 'Essential Jogger Pants',
    price: 75,
    image: '/images/products/p013-jogger.jpg',
    alt: 'Essential Jogger Pants in charcoal',
    stars: '★★★★☆',
    rating: 4.4,
    ratingText: '4.4',
    page: 'product-2',
    origin: 'atelier',
  },
  {
    id: 'p005',
    name: 'Oversized Poplin Shirt',
    price: 85,
    originalPrice: 110,
    badgeType: 'sale',
    badgeText: 'SALE',
    image: '/images/products/p005-shirt.jpg',
    alt: 'Oversized Poplin Shirt in white',
    stars: '★★★★☆',
    rating: 4.4,
    ratingText: '4.4',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p014',
    name: 'Vintage Wash Denim',
    price: 89,
    image: '/images/products/p014-denim.jpg',
    alt: 'Vintage Wash Denim Jeans in dark blue',
    stars: '★★★★★',
    rating: 4.8,
    ratingText: '4.8',
    page: 'product-2',
    origin: 'atelier',
  },
  {
    id: 'p006',
    name: 'Essential Crossbody Bag',
    price: 85,
    image: '/images/products/p006-bag.jpg',
    alt: 'Essential Crossbody Bag in black',
    stars: '★★★★★',
    rating: 5.0,
    ratingText: '5.0',
    page: 'product-3',
    origin: 'atelier',
  },
  {
    id: 'p015',
    name: 'Technical Bomber Jacket',
    price: 220,
    image: '/images/products/p015-bomber.jpg',
    alt: 'Technical Bomber Jacket in sage green',
    stars: '★★★★☆',
    rating: 4.7,
    ratingText: '4.7',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p016',
    name: 'Pique Polo Shirt',
    price: 65,
    image: '/images/products/p016-polo.jpg',
    alt: 'Pique Polo Shirt in ecru',
    stars: '★★★★☆',
    rating: 4.2,
    ratingText: '4.2',
    page: 'product-1',
    origin: 'atelier',
  },
  {
    id: 'p003',
    name: 'Canvas Structure Tote',
    price: 120,
    badgeType: 'new',
    badgeText: 'NEW',
    image: '/images/products/p003-jacket.jpg',
    alt: 'Canvas Structure Tote in onyx black',
    stars: '★★★★★',
    rating: 4.9,
    ratingText: '4.9',
    page: 'product-3',
    origin: 'atelier',
  },
  {
    id: 'p017',
    name: 'French Terry Sweatpants',
    price: 68,
    image: '/images/products/p017-sweatpants.jpg',
    alt: 'French Terry Sweatpants in slate',
    stars: '★★★★☆',
    rating: 4.5,
    ratingText: '4.5',
    page: 'product-2',
    origin: 'atelier',
  },
  {
    id: 'p018',
    name: 'Quilted Puffer Vest',
    price: 95,
    originalPrice: 130,
    badgeType: 'sale',
    badgeText: 'SALE',
    image: '/images/products/p018-vest.jpg',
    alt: 'Quilted Puffer Vest in olive',
    stars: '★★★★☆',
    rating: 4.3,
    ratingText: '4.3',
    page: 'product-1',
    origin: 'atelier',
  },
]

function ShopPage({
  onNavigate,
  searchQuery,
  sellerProducts,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  const [originFilter, setOriginFilter] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  const combinedProducts = [
    ...BASE_SHOP_PRODUCTS.map((product, index) => ({
      ...product,
      featuredOrder: index,
      createdAt: '',
      isSeller: false,
    })),
    ...sellerProducts
      .filter(
        (sellerItem) =>
          !BASE_SHOP_PRODUCTS.some((baseItem) => baseItem.id === sellerItem.id)
      )
      .map((sellerItem, index) => ({
        id: sellerItem.id,
        name: sellerItem.name,
        price: Number(sellerItem.price),
        image: sellerItem.image,
        alt: sellerItem.name,
        origin: sellerItem.origin === 'artist' ? 'artist' : 'atelier',
        artist: sellerItem.artist,
        createdAt: sellerItem.createdAt || '',
        featuredOrder: BASE_SHOP_PRODUCTS.length + index,
        rating: 0,
        isSeller: true,
      })),
  ]

  const sortedProducts = [...combinedProducts].sort((a, b) => {
    if (sortBy === 'featured') {
      return a.featuredOrder - b.featuredOrder
    }
    if (sortBy === 'newest') {
      return (
        (Date.parse(b.createdAt || '') || 0) -
        (Date.parse(a.createdAt || '') || 0)
      )
    }
    if (sortBy === 'price-asc') {
      return a.price - b.price
    }
    if (sortBy === 'price-desc') {
      return b.price - a.price
    }
    if (sortBy === 'rating') {
      return (b.rating || 0) - (a.rating || 0)
    }
    return 0
  })

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()

  const visibleProducts = sortedProducts.filter((product) => {
    const searchable = `${product.name} ${product.alt}`.toLocaleLowerCase()
    const matchesSearch =
      !normalizedQuery || searchable.indexOf(normalizedQuery) !== -1
    const matchesOrigin =
      originFilter === 'all' || product.origin === originFilter
    return matchesSearch && matchesOrigin
  })

  const resultsText = normalizedQuery
    ? `Showing ${visibleProducts.length} of ${sortedProducts.length} products`
    : `Showing ${sortedProducts.length} products`

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <main id="main-content" className="page-content">
      <div className="container">
        <nav className="breadcrumb shop-breadcrumb" aria-label="Breadcrumb">
          <a href="#home" onClick={(e) => handleNav(e, 'home')}>
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Shop</span>
        </nav>

        <div className="page-header">
          <h1 id="shop-heading">All Products</h1>
          <a
            className="btn btn-secondary"
            href="#sell"
            onClick={(e) => handleNav(e, 'sell')}
          >
            Sell with AG ATELIER
          </a>
        </div>

        <div className="mobile-filter-bar" id="mobile-filter-bar">
          <button
            type="button"
            className="btn-mobile-filter"
            id="btn-mobile-filter"
            data-action="toggle-filter"
            aria-label="Open filter panel"
          >
            ⚙ Filter
          </button>
          <button
            type="button"
            className="btn-mobile-sort"
            id="btn-mobile-sort"
            data-action="toggle-sort"
            aria-label="Open sort options"
          >
            ↕ Sort
          </button>
        </div>

        <div className="shop-layout" id="shop-layout">
          <aside
            className="filter-sidebar"
            id="filter-sidebar"
            aria-label="Product filters"
          >
            <h2 className="filter-sidebar-title">Filters</h2>

            <div className="filter-group" id="filter-category">
              <h3 className="filter-group-title">Category</h3>
              <div className="filter-options">
                <label className="filter-option">
                  <input
                    type="checkbox"
                    name="category"
                    value="men"
                    id="filter-men"
                  />
                  Men
                  <span className="filter-option-count">48</span>
                </label>
                <label className="filter-option">
                  <input
                    type="checkbox"
                    name="category"
                    value="women"
                    id="filter-women"
                  />
                  Women
                  <span className="filter-option-count">63</span>
                </label>
                <label className="filter-option">
                  <input
                    type="checkbox"
                    name="category"
                    value="kids"
                    id="filter-kids"
                  />
                  Kids
                  <span className="filter-option-count">22</span>
                </label>
                <label className="filter-option">
                  <input
                    type="checkbox"
                    name="category"
                    value="accessories"
                    id="filter-accessories"
                  />
                  Accessories
                  <span className="filter-option-count">31</span>
                </label>
              </div>
            </div>

            <div className="filter-group" id="filter-origin">
              <h3 className="filter-group-title">Made by</h3>
              <div className="filter-options">
                <label className="filter-option">
                  <input
                    type="radio"
                    name="origin"
                    value="all"
                    checked={originFilter === 'all'}
                    onChange={() => setOriginFilter('all')}
                  />{' '}
                  All products
                </label>
                <label className="filter-option">
                  <input
                    type="radio"
                    name="origin"
                    value="atelier"
                    checked={originFilter === 'atelier'}
                    onChange={() => setOriginFilter('atelier')}
                  />{' '}
                  AG ATELIER
                </label>
                <label className="filter-option">
                  <input
                    type="radio"
                    name="origin"
                    value="artist"
                    checked={originFilter === 'artist'}
                    onChange={() => setOriginFilter('artist')}
                  />{' '}
                  Local artists
                </label>
              </div>
            </div>

            <div className="filter-group" id="filter-price">
              <h3 className="filter-group-title">Price Range</h3>
              <div className="price-range-inputs">
                <input
                  type="number"
                  id="price-min"
                  name="price-min"
                  placeholder="Min $"
                  min="0"
                  aria-label="Minimum price"
                />
                <input
                  type="number"
                  id="price-max"
                  name="price-max"
                  placeholder="Max $"
                  min="0"
                  aria-label="Maximum price"
                />
              </div>
            </div>

            <div className="filter-group" id="filter-size">
              <h3 className="filter-group-title">Size</h3>
              <div className="size-chips">
                <button type="button" className="size-chip" data-size="XS">
                  XS
                </button>
                <button type="button" className="size-chip" data-size="S">
                  S
                </button>
                <button
                  type="button"
                  className="size-chip selected"
                  data-size="M"
                >
                  M
                </button>
                <button type="button" className="size-chip" data-size="L">
                  L
                </button>
                <button type="button" className="size-chip" data-size="XL">
                  XL
                </button>
                <button type="button" className="size-chip" data-size="XXL">
                  XXL
                </button>
                <button type="button" className="size-chip" data-size="OS">
                  One Size
                </button>
              </div>
            </div>

            <div className="filter-group" id="filter-color">
              <h3 className="filter-group-title">Color</h3>
              <div className="color-swatches">
                <button
                  type="button"
                  className="color-swatch selected"
                  style={{ backgroundColor: '#1a1a1a' }}
                  aria-label="Filter by Black"
                  data-color="black"
                ></button>
                <button
                  type="button"
                  className="color-swatch"
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #ddd',
                  }}
                  aria-label="Filter by White"
                  data-color="white"
                ></button>
                <button
                  type="button"
                  className="color-swatch"
                  style={{ backgroundColor: '#f5f1ec' }}
                  aria-label="Filter by Cream"
                  data-color="cream"
                ></button>
                <button
                  type="button"
                  className="color-swatch"
                  style={{ backgroundColor: '#8c7b5a' }}
                  aria-label="Filter by Tan"
                  data-color="tan"
                ></button>
                <button
                  type="button"
                  className="color-swatch"
                  style={{ backgroundColor: '#B5533C' }}
                  aria-label="Filter by Terracotta"
                  data-color="terracotta"
                ></button>
                <button
                  type="button"
                  className="color-swatch"
                  style={{ backgroundColor: '#6b7a6e' }}
                  aria-label="Filter by Sage"
                  data-color="sage"
                ></button>
                <button
                  type="button"
                  className="color-swatch"
                  style={{ backgroundColor: '#4a5568' }}
                  aria-label="Filter by Charcoal"
                  data-color="charcoal"
                ></button>
              </div>
            </div>

            <div className="filter-group" id="filter-rating">
              <h3 className="filter-group-title">Rating</h3>
              <div className="filter-options">
                <label className="filter-option">
                  <input
                    type="radio"
                    name="rating"
                    value="4+"
                    id="filter-rating-4"
                  />
                  ★★★★☆ &amp; above
                </label>
                <label className="filter-option">
                  <input
                    type="radio"
                    name="rating"
                    value="3+"
                    id="filter-rating-3"
                  />
                  ★★★☆☆ &amp; above
                </label>
              </div>
            </div>

            <button
              type="button"
              className="btn-clear-filters"
              id="btn-clear-filters"
              data-action="clear-filters"
            >
              Clear All Filters
            </button>
          </aside>

          <div className="shop-main" id="shop-main">
            <div className="shop-toolbar" id="shop-toolbar">
              <p className="shop-results-count" id="results-count">
                {resultsText}
              </p>
              <div className="sort-select-wrapper">
                <label className="sort-label" htmlFor="sort-select">
                  Sort by:
                </label>
                <select
                  className="sort-select"
                  id="sort-select"
                  name="sort"
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {currencyNotice && (
              <p
                className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
              >
                {currencyNotice}
              </p>
            )}

            <div className="shop-grid" id="shop-product-grid">
              {visibleProducts.map((product) => {
                if (product.isSeller) {
                  return (
                    <article
                      className="product-card"
                      data-origin={product.origin}
                      key={product.id}
                    >
                      <div className="product-card-image">
                        <img src={product.image} alt={product.name} />
                        <span className="product-card-badge badge-tag badge-new">
                          {product.origin === 'artist'
                            ? 'LOCAL ARTIST'
                            : 'AG ATELIER'}
                        </span>
                      </div>
                      <div className="product-card-body">
                        <h3 className="product-card-name">{product.name}</h3>
                        <p className="product-card-creator">
                          {product.origin === 'artist'
                            ? `By ${product.artist}`
                            : 'By AG ATELIER'}
                        </p>
                        <div className="product-card-price">
                          <span className="price">
                            {formatMoney(product.price)}
                          </span>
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
                          Add to Cart
                        </button>
                      </div>
                    </article>
                  )
                }

                const saved = isInWishlist(product.id)
                return (
                  <article
                    className="product-card"
                    id={`shop-card-${product.id}`}
                    key={product.id}
                  >
                    <div className="product-card-image">
                      <img src={product.image} alt={product.alt} />
                      {product.badgeType && (
                        <span
                          className={`product-card-badge badge-tag badge-${product.badgeType}`}
                        >
                          {product.badgeText}
                        </span>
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
                        {saved ? '♥' : '🤍'}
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
                        <span className="stars">{product.stars}</span>
                        <span className="rating-value">
                          {product.ratingText}
                        </span>
                      </div>
                      <div
                        className={`product-card-price${product.originalPrice ? ' price-row' : ''}`}
                      >
                        {product.originalPrice ? (
                          <>
                            <span className="price-current">
                              {formatMoney(product.price)}
                            </span>
                            <span className="price-original">
                              {formatMoney(product.originalPrice)}
                            </span>
                          </>
                        ) : (
                          <span className="price">
                            {formatMoney(product.price)}
                          </span>
                        )}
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
                        Add to Cart
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>

            {normalizedQuery && visibleProducts.length === 0 && (
              <p id="product-search-empty" className="empty-state">
                {`No products found for "${searchQuery.trim()}".`}
              </p>
            )}

            <div className="shop-pagination" id="shop-pagination">
              <button
                type="button"
                className="btn-load-more"
                id="btn-load-more"
                data-action="load-more"
              >
                Load More
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ShopPage
