function NotFoundPage({ onNavigate }) {
  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  return (
    <main id="main-content" className="page-content">
      <div className="error-page" id="error-page">
        <div className="error-content">
          <p className="error-title" id="error-code" aria-label="Error 404">
            404
          </p>
          <h1 className="error-heading" id="error-heading">
            Page Not Found
          </h1>
          <p className="error-text" id="error-text">
            The page you&apos;re looking for seems to have wandered off.
            Let&apos;s get you back on track.
          </p>
          <div className="error-actions" id="error-actions">
            <a
              href="#home"
              className="btn btn-primary"
              id="error-btn-home"
              onClick={(e) => handleNav(e, 'home')}
            >
              ← Back to Home
            </a>
            <a
              href="#shop"
              className="btn btn-secondary"
              id="error-btn-shop"
              onClick={(e) => handleNav(e, 'shop')}
            >
              Shop All
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default NotFoundPage
