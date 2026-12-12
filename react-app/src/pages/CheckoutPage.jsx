import { useState } from 'react'

const COUNTRY_NAMES = {
  '': 'Select Country',
  US: 'United States',
  CA: 'Canada',
  GB: 'United Kingdom',
  AU: 'Australia',
  DE: 'Germany',
  IN: 'India',
}

function CheckoutPage({
  cart,
  session,
  orders,
  onNavigate,
  onPlaceOrder,
  formatMoney,
}) {
  const [fullname, setFullname] = useState(session ? session.name : '')
  const [email, setEmail] = useState(session ? session.email : '')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [stateProvince, setStateProvince] = useState('')
  const [zip, setZip] = useState('')
  const [country, setCountry] = useState('US')
  const [payment, setPayment] = useState('card')
  const [errorMessage, setErrorMessage] = useState('')

  const count = cart.reduce((total, item) => total + Number(item.quantity), 0)
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity),
    0
  )
  const shipping = cart.length ? 9.99 : 0

  const hasPreviousOrder = session
    ? orders.some(
        (order) =>
          String(order.email || '').trim().toLowerCase() ===
            String(session.email || '').trim().toLowerCase() &&
          String(order.status || '').toLowerCase() !== 'cancelled'
      )
    : false

  const firstOrderDiscount =
    session && !hasPreviousOrder ? Math.min(15, subtotal) : 0
  const tax = Math.round((subtotal - firstOrderDiscount) * 0.08 * 100) / 100
  const total = subtotal - firstOrderDiscount + shipping + tax

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
      return
    }

    if (!cart.length) {
      setErrorMessage(
        'Your cart is empty. Add products before placing an order.'
      )
      return
    }

    if (!session || typeof session.email !== 'string') {
      setErrorMessage('Please sign in before placing an order.')
      return
    }

    const paymentLabel =
      {
        card: 'Card',
        paypal: 'PayPal',
        cod: 'Cash on Delivery',
      }[payment] || 'Not specified'

    const shippingAddress = [
      fullname.trim(),
      address.trim(),
      city.trim(),
      stateProvince.trim(),
      zip.trim(),
      COUNTRY_NAMES[country] || '',
    ]
      .filter(Boolean)
      .join(', ')

    const createdAt = new Date().toISOString()
    const order = {
      id:
        'AGA-' +
        createdAt.slice(0, 10).replace(/-/g, '') +
        '-' +
        Date.now().toString().slice(-6),
      email: session.email,
      createdAt,
      items: cart,
      subtotal,
      discount: firstOrderDiscount,
      shipping,
      tax,
      total,
      status: 'Processing',
      paymentMethod: paymentLabel,
      shippingAddress,
    }

    const saved = onPlaceOrder(order)
    if (!saved) {
      setErrorMessage(
        'Unable to save your order in this browser. Please check your browser storage settings.'
      )
      return
    }

    onNavigate('order-confirmation')
  }

  return (
    <>
      <header className="checkout-header" id="checkout-header">
        <a
          href="#home"
          className="checkout-logo"
          id="checkout-logo"
          onClick={(e) => handleNav(e, 'home')}
        >
          AG ATELIER
        </a>
      </header>

      <main id="main-content">
        <div className="container">
          <div className="checkout-layout" id="checkout-layout">
            <form
              className="checkout-form"
              id="checkout-form"
              onSubmit={handleSubmit}
            >
              <div className="checkout-section" id="section-shipping">
                <h2 className="checkout-section-title">
                  <span className="checkout-section-icon" aria-hidden="true">
                    📍
                  </span>
                  Shipping Address
                </h2>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="checkout-fullname">
                    Full Name
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    id="checkout-fullname"
                    name="fullname"
                    placeholder="Jane Doe"
                    required
                    minLength={2}
                    title="Please enter your full name (at least 2 characters)"
                    aria-required="true"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="checkout-email">
                    Email Address
                  </label>
                  <input
                    className="form-input"
                    type="email"
                    id="checkout-email"
                    name="email"
                    placeholder="jane@example.com"
                    required
                    title="Please enter a valid email address"
                    aria-required="true"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="checkout-phone">
                    Phone Number
                  </label>
                  <input
                    className="form-input"
                    type="tel"
                    id="checkout-phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    required
                    pattern="[\+]?[\d\s\-\(\)]{7,15}"
                    title="Please enter a valid phone number"
                    aria-required="true"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="checkout-address">
                    Street Address
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    id="checkout-address"
                    name="address"
                    placeholder="123 Main Street, Apt 4B"
                    required
                    title="Please enter your street address"
                    aria-required="true"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div className="form-row-2" style={{ marginBottom: '1.25rem' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="checkout-city">
                      City
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="checkout-city"
                      name="city"
                      placeholder="New York"
                      required
                      aria-required="true"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="checkout-state">
                      State / Province
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="checkout-state"
                      name="state"
                      placeholder="NY"
                      required
                      aria-required="true"
                      value={stateProvince}
                      onChange={(e) => setStateProvince(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="checkout-zip">
                      ZIP / Postal Code
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="checkout-zip"
                      name="zip"
                      placeholder="10001"
                      required
                      pattern="[A-Z0-9\-\s]{3,10}"
                      title="Please enter a valid postal code"
                      aria-required="true"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="checkout-country">
                      Country
                    </label>
                    <select
                      className="form-select"
                      id="checkout-country"
                      name="country"
                      required
                      aria-required="true"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="IN">India</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="checkout-section" id="section-payment">
                <h2 className="checkout-section-title">
                  <span className="checkout-section-icon" aria-hidden="true">
                    💳
                  </span>
                  Payment Method
                </h2>

                <div
                  className="payment-options"
                  id="payment-options"
                  role="group"
                  aria-label="Select payment method"
                >
                  <label className="payment-card" id="pay-card-option">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      id="pay-card"
                      aria-label="Credit or Debit Card"
                      checked={payment === 'card'}
                      onChange={() => setPayment('card')}
                      required
                    />
                    <div className="payment-card-info">
                      <p className="payment-card-title">Credit / Debit Card</p>
                      <p className="payment-card-desc">
                        Visa, Mastercard, Amex, Discover
                      </p>
                    </div>
                    <div className="payment-card-logo" aria-hidden="true">
                      <span style={{ color: '#1a1f71', fontSize: '1.5rem' }}>
                        VISA
                      </span>
                      <span style={{ color: '#eb001b', fontSize: '1.5rem' }}>
                        ●●
                      </span>
                    </div>
                  </label>

                  <div className="card-details" id="card-details">
                    <div className="form-group">
                      <label className="form-label" htmlFor="card-number">
                        Card Number
                      </label>
                      <input
                        className="form-input"
                        type="text"
                        id="card-number"
                        name="card-number"
                        placeholder="1234 5678 9012 3456"
                        pattern="[\d\s]{19}"
                        maxLength={19}
                        title="Please enter a valid 16-digit card number"
                        aria-label="Card number"
                      />
                    </div>
                    <div className="form-row-2">
                      <div className="form-group">
                        <label className="form-label" htmlFor="card-expiry">
                          Expiry Date
                        </label>
                        <input
                          className="form-input"
                          type="text"
                          id="card-expiry"
                          name="card-expiry"
                          placeholder="MM / YY"
                          pattern="(0[1-9]|1[0-2])[ \/]{1,2}[0-9]{2}"
                          title="Please enter a valid expiry date (MM/YY)"
                          aria-label="Card expiry date"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="card-cvv">
                          CVV
                        </label>
                        <input
                          className="form-input"
                          type="text"
                          id="card-cvv"
                          name="card-cvv"
                          placeholder="123"
                          pattern="[0-9]{3,4}"
                          maxLength={4}
                          title="Please enter the 3 or 4 digit CVV on your card"
                          aria-label="Card CVV"
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="card-name">
                        Name on Card
                      </label>
                      <input
                        className="form-input"
                        type="text"
                        id="card-name"
                        name="card-name"
                        placeholder="JANE DOE"
                        aria-label="Name as printed on card"
                      />
                    </div>
                  </div>

                  <label className="payment-card" id="pay-paypal-option">
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      id="pay-paypal"
                      aria-label="PayPal"
                      checked={payment === 'paypal'}
                      onChange={() => setPayment('paypal')}
                    />
                    <div className="payment-card-info">
                      <p className="payment-card-title">PayPal</p>
                      <p className="payment-card-desc">
                        You&apos;ll be redirected to PayPal to complete payment.
                      </p>
                    </div>
                    <div
                      className="payment-card-logo"
                      aria-hidden="true"
                      style={{ fontWeight: 700, color: '#003087' }}
                    >
                      Pay<span style={{ color: '#009cde' }}>Pal</span>
                    </div>
                  </label>

                  <label className="payment-card" id="pay-cod-option">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      id="pay-cod"
                      aria-label="Cash on Delivery"
                      checked={payment === 'cod'}
                      onChange={() => setPayment('cod')}
                    />
                    <div className="payment-card-info">
                      <p className="payment-card-title">Cash on Delivery</p>
                      <p className="payment-card-desc">
                        Pay when your order arrives at your door.
                      </p>
                    </div>
                    <div className="payment-card-logo" aria-hidden="true">
                      💵
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                id="btn-place-order"
                disabled={cart.length === 0}
              >
                Place Order
              </button>

              {errorMessage && (
                <p
                  className="auth-error"
                  role="alert"
                  style={{ color: '#ba1a1a', marginTop: '0.75rem' }}
                >
                  {errorMessage}
                </p>
              )}

              <p
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-muted)',
                  textAlign: 'center',
                  marginTop: '1rem',
                }}
              >
                By placing your order you agree to our{' '}
                <a
                  href="#terms"
                  style={{ color: 'var(--color-primary-mid)' }}
                  onClick={(e) => e.preventDefault()}
                >
                  Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="#privacy"
                  style={{ color: 'var(--color-primary-mid)' }}
                  onClick={(e) => e.preventDefault()}
                >
                  Privacy Policy
                </a>
                .
              </p>
            </form>

            <aside
              className="checkout-summary"
              id="checkout-summary"
              aria-label="Order summary"
            >
              <h2 className="checkout-summary-title">Order Summary</h2>

              <div id="checkout-order-items">
                {cart.length ? (
                  cart.map((item) => (
                    <div className="checkout-order-item" key={item.id}>
                      <div className="checkout-item-image">
                        {item.image && (
                          <img src={item.image} alt={item.name} />
                        )}
                      </div>
                      <div className="checkout-item-info">
                        <p className="checkout-item-name">{item.name}</p>
                        <p className="checkout-item-meta">
                          Size: {item.size || 'OS'} | Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="checkout-item-price">
                        {formatMoney(Number(item.price) * Number(item.quantity))}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="empty-state">Your cart is empty.</p>
                )}
              </div>

              <div className="checkout-totals">
                <div className="checkout-total-row">
                  <span id="checkout-subtotal-label">
                    Subtotal ({count} items)
                  </span>
                  <span id="checkout-subtotal">{formatMoney(subtotal)}</span>
                </div>
                <div
                  className="checkout-total-row"
                  id="checkout-first-order-discount-row"
                  hidden={firstOrderDiscount <= 0}
                >
                  <span>First order discount</span>
                  <span id="checkout-first-order-discount">
                    -{formatMoney(firstOrderDiscount)}
                  </span>
                </div>
                <div className="checkout-total-row">
                  <span>Shipping</span>
                  <span id="checkout-shipping">{formatMoney(shipping)}</span>
                </div>
                <div className="checkout-total-row">
                  <span>Tax (8%)</span>
                  <span id="checkout-tax">{formatMoney(tax)}</span>
                </div>
              </div>

              <div className="checkout-grand-total">
                <span>Total</span>
                <span id="checkout-total">{formatMoney(total)}</span>
              </div>

              <button
                type="submit"
                form="checkout-form"
                className="btn btn-primary btn-full"
                id="checkout-summary-submit"
                disabled={cart.length === 0}
              >
                Place Order
              </button>
              <p className="checkout-note">
                🔒 Your payment info is encrypted and never stored on our
                servers.
              </p>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}

export default CheckoutPage
