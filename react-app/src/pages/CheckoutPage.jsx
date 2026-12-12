import { useEffect, useState } from 'react'

const CHECKOUT_COUNTRY_KEY = 'ag-atelier-checkout-country'

function CheckoutPage({
  cart,
  session,
  orders,
  onNavigate,
  onPlaceOrder,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  const [fullname, setFullname] = useState(session ? session.name : '')
  const [email, setEmail] = useState(session ? session.email : '')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [stateProvince, setStateProvince] = useState('')
  const [zip, setZip] = useState('')
  const [country, setCountry] = useState(() => {
    try {
      return localStorage.getItem(CHECKOUT_COUNTRY_KEY) || 'IN'
    } catch {
      return 'IN'
    }
  })
  const [countries, setCountries] = useState([])
  const [countriesLoading, setCountriesLoading] = useState(true)
  const [countriesError, setCountriesError] = useState('')
  const [pinLoading, setPinLoading] = useState(false)
  const [pinError, setPinError] = useState('')
  const [pinInfo, setPinInfo] = useState('')
  const [payment, setPayment] = useState('card')
  const [errorMessage, setErrorMessage] = useState('')

  const isIndiaSelected =
    country === 'IN' || country.trim().toLowerCase() === 'india'

  // API 3: Fetch countries dynamically and sort alphabetically
  useEffect(() => {
    let isCancelled = false

    async function fetchCountries() {
      setCountriesLoading(true)
      setCountriesError('')
      try {
        const response = await fetch(
          'https://countriesnow.space/api/v0.1/countries/iso'
        )
        if (!response.ok) {
          throw new Error('Failed to load country list')
        }
        const result = await response.json()
        if (!result || result.error || !Array.isArray(result.data)) {
          throw new Error('Invalid country response')
        }

        const formattedCountries = result.data
          .filter((item) => item && item.name && item.Iso2)
          .map((item) => ({
            name: item.name.trim(),
            code: item.Iso2.trim().toUpperCase(),
          }))
          .sort((a, b) => a.name.localeCompare(b.name))

        if (!isCancelled) {
          setCountries(formattedCountries)
        }
      } catch {
        if (!isCancelled) {
          setCountriesError(
            'Unable to load country list. Please enter your country manually.'
          )
          setCountry((prev) => (prev === 'IN' ? 'India' : prev))
        }
      } finally {
        if (!isCancelled) {
          setCountriesLoading(false)
        }
      }
    }

    fetchCountries()
    return () => {
      isCancelled = true
    }
  }, [])

  // API 1: Fetch Indian city/district and state automatically for 6-digit PIN codes
  useEffect(() => {
    const trimmedZip = zip.trim()

    if (!isIndiaSelected) {
      setPinLoading(false)
      setPinError('')
      setPinInfo('')
      return
    }

    if (!/^\d{6}$/.test(trimmedZip)) {
      setPinLoading(false)
      setPinInfo('')
      if (trimmedZip.length > 0 && /[^\d]/.test(trimmedZip)) {
        setPinError('Indian PIN code must contain 6 digits only.')
      } else {
        setPinError('')
      }
      return
    }

    let isCancelled = false
    const controller = new AbortController()

    async function fetchPostalDetails() {
      setPinLoading(true)
      setPinError('')
      setPinInfo('')

      try {
        const response = await fetch(
          `https://api.postalpincode.in/pincode/${trimmedZip}`,
          { signal: controller.signal }
        )
        if (!response.ok) {
          throw new Error('Failed to fetch postal details')
        }

        const data = await response.json()
        if (isCancelled) return

        const firstResult = Array.isArray(data) ? data[0] : null
        if (
          firstResult &&
          firstResult.Status === 'Success' &&
          Array.isArray(firstResult.PostOffice) &&
          firstResult.PostOffice.length > 0
        ) {
          const office = firstResult.PostOffice[0]
          const district = office.District || ''
          const state = office.State || ''
          setCity(district)
          setStateProvince(state)
          setPinInfo(`Detected: ${district}, ${state}`)
        } else {
          setPinError(
            'Invalid Indian PIN code. Please check it or enter city and state manually.'
          )
        }
      } catch (error) {
        if (error.name === 'AbortError' || isCancelled) return
        setPinError(
          'Could not fetch postal details. Please enter city and state manually.'
        )
      } finally {
        if (!isCancelled) {
          setPinLoading(false)
        }
      }
    }

    fetchPostalDetails()

    return () => {
      isCancelled = true
      controller.abort()
    }
  }, [zip, isIndiaSelected])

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

  function handleCountryChange(nextCountry) {
    setCountry(nextCountry)
    try {
      localStorage.setItem(CHECKOUT_COUNTRY_KEY, nextCountry)
    } catch {
      // Ignore storage errors when saving country selection.
    }
  }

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

    const selectedCountry = countries.find((item) => item.code === country)
    const countryName = selectedCountry ? selectedCountry.name : country.trim()

    const shippingAddress = [
      fullname.trim(),
      address.trim(),
      city.trim(),
      stateProvince.trim(),
      zip.trim(),
      countryName,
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
                      placeholder={isIndiaSelected ? '140401' : '10001'}
                      required
                      pattern={
                        isIndiaSelected ? '\\d{6}' : '[A-Za-z0-9\\-\\s]{3,10}'
                      }
                      maxLength={isIndiaSelected ? 6 : 10}
                      title={
                        isIndiaSelected
                          ? 'Please enter a valid 6-digit Indian PIN code'
                          : 'Please enter a valid postal code'
                      }
                      aria-required="true"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                    />
                    {isIndiaSelected && pinLoading && (
                      <p className="api-status-text" id="pin-status-loading">
                        Fetching city and state for PIN code...
                      </p>
                    )}
                    {isIndiaSelected && !pinLoading && pinInfo && (
                      <p
                        className="api-status-text api-status-success"
                        id="pin-status-success"
                      >
                        {pinInfo}
                      </p>
                    )}
                    {isIndiaSelected && !pinLoading && pinError && (
                      <p
                        className="api-status-text api-status-error"
                        id="pin-status-error"
                        role="alert"
                      >
                        {pinError}
                      </p>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="checkout-country">
                      Country
                    </label>
                    {countriesError ? (
                      <input
                        className="form-input"
                        type="text"
                        id="checkout-country"
                        name="country"
                        placeholder="Enter country"
                        required
                        aria-required="true"
                        value={country}
                        onChange={(e) => handleCountryChange(e.target.value)}
                      />
                    ) : (
                      <select
                        className="form-select"
                        id="checkout-country"
                        name="country"
                        required
                        aria-required="true"
                        value={country}
                        onChange={(e) => handleCountryChange(e.target.value)}
                      >
                        <option value="">Select Country</option>
                        {countries.length > 0 ? (
                          countries.map((item) => (
                            <option key={item.code} value={item.code}>
                              {item.name}
                            </option>
                          ))
                        ) : (
                          country && (
                            <option value={country}>
                              {country === 'IN' ? 'India' : country}
                            </option>
                          )
                        )}
                      </select>
                    )}
                    {countriesLoading && (
                      <p className="api-status-text" id="country-status-loading">
                        Loading countries...
                      </p>
                    )}
                    {countriesError && (
                      <p
                        className="api-status-text api-status-error"
                        id="country-status-error"
                        role="alert"
                      >
                        {countriesError}
                      </p>
                    )}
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
              {currencyNotice && (
                <p
                  className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
                  style={{ textAlign: 'center', marginTop: '0.75rem', marginBottom: 0 }}
                >
                  {currencyNotice}
                </p>
              )}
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
