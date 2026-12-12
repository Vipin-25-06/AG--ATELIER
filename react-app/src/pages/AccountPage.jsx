import { useState } from 'react'

function AccountPage({
  session,
  orders,
  onNavigate,
  onLogout,
  onCancelOrder,
  formatMoney,
  currencyNotice,
  currencyNoticeIsError,
}) {
  const [activeSection, setActiveSection] = useState('orders')
  const [profileName, setProfileName] = useState(session ? session.name : '')
  const [profileEmail, setProfileEmail] = useState(session ? session.email : '')
  const [profilePhone, setProfilePhone] = useState('+1 (555) 012-3456')

  const userInitial = session ? session.name.trim().charAt(0).toUpperCase() : ''

  const userOrders = session
    ? orders
        .filter((order) => order.email === session.email)
        .slice()
        .reverse()
    : []

  function handleSectionClick(event, section) {
    event.preventDefault()
    setActiveSection(section)
  }

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function handleStaticFormSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
    }
  }

  return (
    <main id="main-content" className="page-content">
      <div className="container">
        <div className="account-layout" id="account-layout">
          <aside
            className="account-sidebar"
            id="account-sidebar"
            aria-label="Account navigation"
          >
            <div className="account-user-card" id="account-user-card">
              <div
                className="account-avatar"
                id="account-avatar"
                aria-hidden="true"
              >
                {userInitial}
              </div>
              <p className="account-user-name" id="account-user-name">
                {session ? session.name : ''}
              </p>
              <p className="account-user-email" id="account-user-email">
                {session ? session.email : ''}
              </p>
            </div>

            <nav className="account-nav" aria-label="Account sections">
              <a
                href="#orders"
                className={`account-nav-link${activeSection === 'orders' ? ' active' : ''}`}
                id="nav-orders"
                onClick={(e) => handleSectionClick(e, 'orders')}
              >
                📦 My Orders
              </a>
              <a
                href="#wishlist"
                className="account-nav-link"
                id="nav-wishlist-link"
                onClick={(e) => handleNav(e, 'wishlist')}
              >
                🤍 Wishlist
              </a>
              <a
                href="#addresses"
                className={`account-nav-link${activeSection === 'addresses' ? ' active' : ''}`}
                id="nav-addresses"
                onClick={(e) => handleSectionClick(e, 'addresses')}
              >
                📍 Addresses
              </a>
              <a
                href="#profile"
                className={`account-nav-link${activeSection === 'profile' ? ' active' : ''}`}
                id="nav-profile"
                onClick={(e) => handleSectionClick(e, 'profile')}
              >
                👤 Profile Settings
              </a>
              <a
                href="#password"
                className={`account-nav-link${activeSection === 'password' ? ' active' : ''}`}
                id="nav-password"
                onClick={(e) => handleSectionClick(e, 'password')}
              >
                🔒 Change Password
              </a>
              <a
                href="#home"
                className="account-nav-link btn-logout"
                id="sidebar-logout"
                style={{ textDecoration: 'none', color: 'var(--color-error)' }}
                onClick={(e) => {
                  e.preventDefault()
                  onLogout()
                }}
              >
                🚪 Logout
              </a>
            </nav>
          </aside>

          <div className="account-main" id="account-main">
            <section
              id="profile"
              className="account-section"
              aria-label="Profile settings"
              style={{
                display: activeSection === 'profile' ? 'block' : 'none',
              }}
            >
              <h2 className="account-section-title" id="profile-title">
                Profile Settings
              </h2>
              <form
                id="profile-form"
                style={{ maxWidth: '480px' }}
                onSubmit={handleStaticFormSubmit}
              >
                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="profile-name">
                    Full Name
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    id="profile-name"
                    name="name"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="profile-email">
                    Email Address
                  </label>
                  <input
                    className="form-input"
                    type="email"
                    id="profile-email"
                    name="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" htmlFor="profile-phone">
                    Phone Number
                  </label>
                  <input
                    className="form-input"
                    type="tel"
                    id="profile-phone"
                    name="phone"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  id="btn-save-profile"
                >
                  Save Changes
                </button>
              </form>
            </section>

            <section
              id="addresses"
              className="account-section"
              aria-label="Manage Addresses"
              style={{
                display: activeSection === 'addresses' ? 'block' : 'none',
              }}
            >
              <h2 className="account-section-title" id="addresses-title">
                Manage Addresses
              </h2>
              <form
                id="address-form"
                style={{ maxWidth: '480px' }}
                onSubmit={handleStaticFormSubmit}
              >
                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="address-street">
                    Street Address
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    id="address-street"
                    name="street"
                    placeholder="123 Main St"
                    required
                  />
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  <div className="form-group" style={{ flex: 1 }}>
                    <label className="form-label" htmlFor="address-city">
                      City
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="address-city"
                      name="city"
                      required
                    />
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label className="form-label" htmlFor="address-zip">
                      ZIP Code
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="address-zip"
                      name="zip"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn btn-secondary"
                  id="btn-save-address"
                >
                  Save Address
                </button>
              </form>
            </section>

            <section
              id="password"
              className="account-section"
              aria-label="Change Password"
              style={{
                display: activeSection === 'password' ? 'block' : 'none',
              }}
            >
              <h2 className="account-section-title" id="password-title">
                Change Password
              </h2>
              <form
                id="password-form"
                style={{ maxWidth: '480px' }}
                onSubmit={handleStaticFormSubmit}
              >
                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="current-password">
                    Current Password
                  </label>
                  <input
                    className="form-input"
                    type="password"
                    id="current-password"
                    name="current-password"
                    required
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label className="form-label" htmlFor="new-password">
                    New Password
                  </label>
                  <input
                    className="form-input"
                    type="password"
                    id="new-password"
                    name="new-password"
                    required
                    minLength={8}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label className="form-label" htmlFor="confirm-new-password">
                    Confirm New Password
                  </label>
                  <input
                    className="form-input"
                    type="password"
                    id="confirm-new-password"
                    name="confirm-new-password"
                    required
                    minLength={8}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  id="btn-save-password"
                >
                  Update Password
                </button>
              </form>
            </section>

            <section
              id="orders"
              className="account-section"
              aria-label="My orders"
              style={{
                display: activeSection === 'orders' ? 'block' : 'none',
              }}
            >
              <h1 className="account-section-title" id="orders-title">
                My Orders
              </h1>

              {currencyNotice && (
                <p
                  className={`currency-notice${currencyNoticeIsError ? ' currency-notice-error' : ''}`}
                >
                  {currencyNotice}
                </p>
              )}

              <table
                className="account-orders-table"
                id="orders-table"
                hidden={userOrders.length === 0}
              >
                <thead>
                  <tr>
                    <th scope="col">Order #</th>
                    <th scope="col">Date</th>
                    <th scope="col">Items</th>
                    <th scope="col">Total</th>
                    <th scope="col">Status</th>
                    <th scope="col">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody id="orders-list">
                  {userOrders.map((order) => {
                    const itemCount = order.items.reduce(
                      (count, item) => count + Number(item.quantity || 0),
                      0
                    )
                    const isCancelled = order.status === 'Cancelled'
                    return (
                      <tr key={order.id}>
                        <td>{`#${order.id}`}</td>
                        <td>
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          {itemCount} {itemCount === 1 ? 'item' : 'items'}
                        </td>
                        <td>{formatMoney(order.total)}</td>
                        <td>
                          <span
                            className={`status-badge ${isCancelled ? 'status-cancelled' : 'status-processing'}`}
                          >
                            {isCancelled
                              ? 'Cancelled'
                              : order.status || 'Processing'}
                          </span>
                        </td>
                        <td>
                          <a
                            href="#order-confirmation"
                            className="order-view-link"
                            onClick={(e) => handleNav(e, 'order-confirmation')}
                          >
                            View order
                          </a>
                          {!isCancelled && (
                            <button
                              type="button"
                              className="order-cancel-button"
                              data-cancel-order={order.id}
                              onClick={() => onCancelOrder(order.id)}
                            >
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              <p
                id="orders-empty"
                className="empty-state"
                hidden={userOrders.length > 0}
              >
                You have not placed any orders yet.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}

export default AccountPage
