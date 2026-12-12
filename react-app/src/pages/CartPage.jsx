function CartPage({
  cart,
  onNavigate,
  onUpdateCartQty,
  onRemoveFromCart,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  const count = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <main id="main-content" className="page-content">
      <div className="container">
        <div className="page-header">
          <h1 id="cart-heading">Your Cart</h1>
        </div>

        <div className="cart-layout" id="cart-layout">
          <section id="cart-items-section" aria-label="Cart items">
            <div className="cart-items" id="cart-items">
              {cart.length ? (
                cart.map((item) => (
                  <div
                    className="cart-item"
                    key={item.id}
                    data-product-id={item.id}
                  >
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-details">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-meta">
                        Size: {item.size || 'OS'}
                        {item.color ? ` | Color: ${item.color}` : ''}
                      </p>
                      <p className="cart-item-unit-price">
                        {formatMoney(item.price)}
                      </p>
                      <div className="cart-qty-stepper">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          data-action="qty-decrease"
                          data-product-id={item.id}
                          aria-label="Decrease quantity"
                          onClick={() => onUpdateCartQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span className="cart-qty-display" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          data-action="qty-increase"
                          data-product-id={item.id}
                          aria-label="Increase quantity"
                          onClick={() => onUpdateCartQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-right">
                      <span className="cart-item-total">
                        {formatMoney(item.price * item.quantity)}
                      </span>
                      <button
                        type="button"
                        className="btn-remove"
                        data-action="remove-item"
                        data-product-id={item.id}
                        aria-label={`Remove ${item.name} from cart`}
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="empty-state">Your cart is empty.</p>
              )}
            </div>
          </section>

          <aside
            className="order-summary"
            id="order-summary"
            aria-label="Order summary"
          >
            <h2 className="order-summary-title">Order Summary</h2>

            <div className="summary-lines" id="summary-lines">
              <div className="summary-line">
                <span className="summary-line-label">
                  Subtotal ({count} items)
                </span>
                <span className="summary-line-value" id="summary-subtotal">
                  {formatMoney(subtotal)}
                </span>
              </div>
              <div className="summary-line">
                <span className="summary-line-label">Shipping</span>
                <span className="summary-line-value" id="summary-shipping">
                  Calculated at checkout
                </span>
              </div>
              <div className="summary-line">
                <span className="summary-line-label">Discount</span>
                <span className="summary-line-value" id="summary-discount">
                  —
                </span>
              </div>
            </div>

            <div className="summary-total-row" id="summary-total-row">
              <span className="summary-total-label">Total</span>
              <span className="summary-total-value" id="summary-total">
                {formatMoney(subtotal)}
              </span>
            </div>

            <div className="summary-actions">
              <a
                href="#checkout"
                className="btn btn-primary btn-full"
                id="btn-checkout"
                onClick={(e) => handleNav(e, 'checkout')}
              >
                Proceed to Checkout
              </a>
              <a
                href="#shop"
                className="btn btn-secondary btn-full"
                id="btn-continue-shopping"
                onClick={(e) => handleNav(e, 'shop')}
              >
                Continue Shopping
              </a>
            </div>

            <p className="summary-note">
              Free shipping on orders over {formatMoney(200)}. Tax calculated at
              checkout.
            </p>
            {currencyNotice && (
              <p
                className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
                style={{ marginTop: '0.5rem', marginBottom: 0, textAlign: 'center' }}
              >
                {currencyNotice}
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}

export default CartPage
