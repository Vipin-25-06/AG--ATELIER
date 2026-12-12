function OrderConfirmationPage({
  session,
  orders,
  onNavigate,
  onCancelOrder,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  const latestOrder = session
    ? orders
        .slice()
        .reverse()
        .find((item) => item.email === session.email)
    : null

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  const isCancelled = latestOrder && latestOrder.status === 'Cancelled'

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

      <main id="main-content" className="confirmation-page">
        <div className="confirmation-card" id="order-confirmation-card">
          <div className="confirmation-icon" aria-hidden="true">
            ✅
          </div>

          <h1 className="confirmation-title" id="confirmation-title">
            {isCancelled ? 'Order Cancelled' : 'Order Confirmed!'}
          </h1>
          <p className="confirmation-subtitle" id="confirmation-subtitle">
            Thank you for your order. We&apos;re getting it ready now and will
            email you when it ships.
          </p>

          <div className="confirmation-details" id="confirmation-details">
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Order Number</span>
              <span className="confirmation-detail-value" id="order-number">
                {latestOrder ? `#${latestOrder.id}` : '#AGA-20241023-7842'}
              </span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Order Date</span>
              <span className="confirmation-detail-value" id="order-date">
                {latestOrder
                  ? new Date(latestOrder.createdAt).toLocaleDateString()
                  : 'October 23, 2024'}
              </span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">
                Estimated Delivery
              </span>
              <span className="confirmation-detail-value" id="order-delivery">
                Oct 28 – Oct 31, 2024
              </span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Total Paid</span>
              <span className="confirmation-detail-value" id="order-total">
                {latestOrder
                  ? formatMoney(latestOrder.total)
                  : formatMoney(328.59)}
              </span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Payment Method</span>
              <span className="confirmation-detail-value" id="order-payment">
                {latestOrder ? latestOrder.paymentMethod : 'Visa ···· 4242'}
              </span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Shipping To</span>
              <span className="confirmation-detail-value" id="order-address">
                {latestOrder
                  ? latestOrder.shippingAddress
                  : 'Jane Doe, New York, NY 10001'}
              </span>
            </div>
          </div>

          {currencyNotice && (
            <p
              className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
              style={{ textAlign: 'center', marginTop: '1rem' }}
            >
              {currencyNotice}
            </p>
          )}

          <div className="confirmation-actions" id="confirmation-actions">
            <button
              type="button"
              className="btn btn-secondary"
              id="btn-cancel-order"
              data-cancel-order={latestOrder ? latestOrder.id : ''}
              hidden={!latestOrder || isCancelled}
              onClick={() => latestOrder && onCancelOrder(latestOrder.id)}
            >
              Cancel Order
            </button>
            <a
              href="#shop"
              className="btn btn-primary"
              id="btn-continue-shopping"
              onClick={(e) => handleNav(e, 'shop')}
            >
              Continue Shopping
            </a>
            <a
              href="#account"
              className="btn btn-secondary"
              id="btn-view-orders"
              onClick={(e) => handleNav(e, 'account')}
            >
              View My Orders
            </a>
          </div>
        </div>
      </main>
    </>
  )
}

export default OrderConfirmationPage
