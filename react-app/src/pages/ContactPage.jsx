function ContactPage() {
  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <main id="main-content" className="page-content">
      <section
        className="contact-hero"
        id="contact-hero"
        aria-label="Contact us header"
      >
        <div className="container">
          <h1 id="contact-hero-title">Get in Touch</h1>
          <p id="contact-hero-subtitle">
            Have a question or just want to say hello? We&apos;d love to hear
            from you.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="contact-layout" id="contact-layout">
          <div className="contact-info" id="contact-info">
            <h2 className="contact-info-title" id="contact-info-title">
              Contact Information
            </h2>
            <div className="contact-info-items">
              <div className="contact-info-item" id="contact-email-info">
                <span className="contact-info-icon" aria-hidden="true">
                  ✉️
                </span>
                <div>
                  <p className="contact-info-label">Email</p>
                  <p className="contact-info-value">hello@agatelier.com</p>
                  <p className="contact-info-value">support@agatelier.com</p>
                </div>
              </div>
              <div className="contact-info-item" id="contact-hours">
                <span className="contact-info-icon" aria-hidden="true">
                  🕐
                </span>
                <div>
                  <p className="contact-info-label">Support Hours</p>
                  <p className="contact-info-value">
                    Monday – Friday: 9am – 6pm EST
                  </p>
                  <p className="contact-info-value">Weekends: 10am – 3pm EST</p>
                </div>
              </div>
              <div className="contact-info-item" id="contact-address">
                <span className="contact-info-icon" aria-hidden="true">
                  📍
                </span>
                <div>
                  <p className="contact-info-label">Studio Address</p>
                  <p className="contact-info-value">
                    248 Mercer Street, Floor 3
                    <br />
                    New York, NY 10012
                  </p>
                </div>
              </div>
              <div className="contact-info-item" id="contact-response">
                <span className="contact-info-icon" aria-hidden="true">
                  ⏱
                </span>
                <div>
                  <p className="contact-info-label">Response Time</p>
                  <p className="contact-info-value">
                    We typically reply within 24 hours on business days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card" id="contact-form-card">
            <h2 className="contact-form-title" id="contact-form-title">
              Send a Message
            </h2>

            <form
              className="contact-form"
              id="contact-form"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="contact-form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-first-name">
                    First Name
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    id="contact-first-name"
                    name="first-name"
                    placeholder="Jane"
                    required
                    minLength={2}
                    title="Please enter your first name"
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-last-name">
                    Last Name
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    id="contact-last-name"
                    name="last-name"
                    placeholder="Doe"
                    required
                    minLength={2}
                    title="Please enter your last name"
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  className="form-input"
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="jane@example.com"
                  required
                  title="Please enter a valid email address"
                  aria-required="true"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">
                  Subject
                </label>
                <select
                  className="form-select"
                  id="contact-subject"
                  name="subject"
                  required
                  title="Please select a subject"
                  aria-required="true"
                >
                  <option value="">Select a subject…</option>
                  <option value="order">Order Inquiry</option>
                  <option value="return">Returns &amp; Exchanges</option>
                  <option value="sizing">Sizing Help</option>
                  <option value="wholesale">Wholesale</option>
                  <option value="press">Press &amp; Media</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  className="form-textarea"
                  id="contact-message"
                  name="message"
                  placeholder="Tell us how we can help you…"
                  required
                  minLength={10}
                  rows={5}
                  title="Please enter your message (at least 10 characters)"
                  aria-required="true"
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                id="btn-contact-submit"
              >
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ContactPage
