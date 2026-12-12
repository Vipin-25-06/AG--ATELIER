function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  session,
  onLogout,
  searchQuery,
  onSearchChange,
  showSearch = true,
  currency = 'USD',
  onCurrencyChange,
}) {
  const isShopActive =
    currentPage === 'shop' ||
    currentPage === 'product-1' ||
    currentPage === 'product-2' ||
    currentPage === 'product-3'

  function handleLinkClick(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function handleSearchKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      onNavigate('shop')
    }
  }

  const userInitial = session ? session.name.trim().charAt(0).toUpperCase() : ''

  return (
    <header className="site-header" id="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a
          href="#home"
          className="nav-logo"
          id="nav-logo"
          onClick={(e) => handleLinkClick(e, 'home')}
        >
          AG ATELIER
        </a>

        <ul className="nav-links" id="nav-links">
          <li>
            <a
              href="#home"
              className={`nav-link${currentPage === 'home' ? ' active' : ''}`}
              id="nav-home"
              onClick={(e) => handleLinkClick(e, 'home')}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#shop"
              className={`nav-link${isShopActive ? ' active' : ''}`}
              id="nav-shop"
              onClick={(e) => handleLinkClick(e, 'shop')}
            >
              Shop
            </a>
          </li>
          <li>
            <a
              href="#sell"
              className={`nav-link${currentPage === 'sell' ? ' active' : ''}`}
              id="nav-sell"
              onClick={(e) => handleLinkClick(e, 'sell')}
            >
              Sell
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={`nav-link${currentPage === 'about' ? ' active' : ''}`}
              id="nav-about"
              onClick={(e) => handleLinkClick(e, 'about')}
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={`nav-link${currentPage === 'contact' ? ' active' : ''}`}
              id="nav-contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              Contact Us
            </a>
          </li>
        </ul>

        <div className="nav-right">
          {showSearch && (
            <div className="nav-search" id="nav-search-bar">
              <span className="nav-search-icon" aria-hidden="true">
                🔍
              </span>
              <input
                type="search"
                id="nav-search-input"
                placeholder="Search products…"
                aria-label="Search products"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </div>
          )}

          <select
            className="nav-currency-select"
            id="nav-currency-select"
            aria-label="Select display currency"
            value={currency}
            onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          >
            <option value="USD">USD ($)</option>
            <option value="INR">INR (₹)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
          </select>

          <a
            href="#wishlist"
            className="nav-icon-btn"
            id="nav-wishlist-btn"
            aria-label="View wishlist"
            onClick={(e) => handleLinkClick(e, 'wishlist')}
          >
            🤍
            <span
              className="badge"
              id="wishlist-badge"
              aria-label={`${wishlistCount} items in wishlist`}
              hidden={wishlistCount === 0}
            >
              {wishlistCount}
            </span>
          </a>

          <a
            href="#cart"
            className={`nav-icon-btn${currentPage === 'cart' ? ' active' : ''}`}
            id="nav-cart-btn"
            aria-label="View shopping cart"
            onClick={(e) => handleLinkClick(e, 'cart')}
          >
            🛍
            <span
              className="badge"
              id="cart-badge"
              aria-label={`${cartCount} items in cart`}
              hidden={cartCount === 0}
            >
              {cartCount}
            </span>
          </a>

          {session ? (
            <div className="nav-user" id="nav-auth-loggedin">
              <a
                href="#account"
                className="nav-user-name"
                id="nav-user-account"
                onClick={(e) => handleLinkClick(e, 'account')}
              >
                Account
              </a>
              <span className="nav-user-avatar" id="nav-user-avatar" aria-hidden="true">
                {userInitial}
              </span>
              <span className="nav-user-name" id="nav-user-name">
                {session.name}
              </span>
              <button
                type="button"
                className="btn-logout"
                id="btn-logout"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="nav-auth" id="nav-auth-guest">
              <a
                href="#login"
                className="nav-login-link"
                id="nav-login-link"
                onClick={(e) => handleLinkClick(e, 'login')}
              >
                Login
              </a>
              <a
                href="#signup"
                className="nav-signup-btn"
                id="nav-signup-btn"
                onClick={(e) => handleLinkClick(e, 'signup')}
              >
                Sign Up
              </a>
            </div>
          )}
        </div>

        <button
          type="button"
          className="hamburger"
          id="hamburger-btn"
          data-action="toggle-menu"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="nav-links"
        >
          ☰
        </button>
      </nav>
    </header>
  )
}

export default Navbar
