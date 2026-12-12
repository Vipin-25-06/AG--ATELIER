function Footer({ onNavigate }) {
  function handleLinkClick(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function handleFormSubmit(event) {
    event.preventDefault()
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
    }
  }

  return (
    <footer className="site-footer" id="site-footer" aria-label="Site footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand" id="footer-brand">
            <a
              href="#home"
              className="footer-logo"
              onClick={(e) => handleLinkClick(e, 'home')}
            >
              AG ATELIER
            </a>
            <p>
              Redefining the modern wardrobe through intentional design and
              uncompromising quality.
            </p>
          </div>

          <nav id="footer-about-nav" aria-label="About navigation">
            <h3 className="footer-col-title">About Us</h3>
            <ul className="footer-col-links">
              <li>
                <a
                  href="#about"
                  id="footer-about-link"
                  onClick={(e) => handleLinkClick(e, 'about')}
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  id="footer-mission-link"
                  onClick={(e) => handleLinkClick(e, 'about')}
                >
                  Mission &amp; Values
                </a>
              </li>
              <li>
                <a
                  href="#shop"
                  id="footer-collections-link"
                  onClick={(e) => handleLinkClick(e, 'shop')}
                >
                  Collections
                </a>
              </li>
            </ul>
          </nav>

          <nav id="footer-contact-nav" aria-label="Contact navigation">
            <h3 className="footer-col-title">Contact Us</h3>
            <ul className="footer-col-links">
              <li>
                <a
                  href="#contact"
                  id="footer-contact-link"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                >
                  Get in Touch
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  id="footer-support-link"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                >
                  Support
                </a>
              </li>
              <li>
                <a href="mailto:hello@agatelier.com" id="footer-email-link">
                  hello@agatelier.com
                </a>
              </li>
            </ul>
          </nav>

          <div id="footer-contact-form-col">
            <h3 className="footer-col-title">Send a Message</h3>
            <form
              className="footer-contact-form"
              id="footer-contact-form"
              onSubmit={handleFormSubmit}
            >
              <input
                type="text"
                id="footer-form-name"
                name="name"
                placeholder="Your name"
                required
                aria-label="Your full name"
              />
              <input
                type="email"
                id="footer-form-email"
                name="email"
                placeholder="Your email"
                required
                aria-label="Your email address"
              />
              <textarea
                id="footer-form-message"
                name="message"
                placeholder="Your message…"
                required
                rows="3"
                aria-label="Your message"
              ></textarea>
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                id="footer-form-submit"
              >
                Send →
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom" id="footer-bottom">
          <p className="footer-copyright" id="footer-copyright">
            &copy; 2024 AG ATELIER. All rights reserved.
          </p>
          <nav className="footer-bottom-links" aria-label="Legal links">
            <a href="#privacy" id="footer-privacy" onClick={(e) => e.preventDefault()}>
              Privacy Policy
            </a>
            <a href="#terms" id="footer-terms" onClick={(e) => e.preventDefault()}>
              Terms of Service
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer
