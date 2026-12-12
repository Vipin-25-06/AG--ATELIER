import { useState } from 'react'

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let index = 0; index < 5; index += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

function ForgotPasswordPage({ onNavigate }) {
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha)

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function handleSubmit(event) {
    event.preventDefault()
    onNavigate('login')
  }

  return (
    <main id="main-content" className="auth-page">
      <div className="auth-card" id="forgot-password-card">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-3)' }}>
          <a
            href="#home"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--color-onyx)',
            }}
            onClick={(e) => handleNav(e, 'home')}
          >
            AG ATELIER
          </a>
        </div>

        <h1 className="auth-title" id="forgot-title">
          Reset Password
        </h1>
        <p className="auth-subtitle" id="forgot-subtitle">
          Enter your email, choose a new password, and confirm with the security
          code.
        </p>

        <form
          className="auth-form"
          id="forgot-form"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label className="form-label" htmlFor="forgot-email">
              Email Address
            </label>
            <input
              className="form-input"
              type="email"
              id="forgot-email"
              name="email"
              placeholder="you@example.com"
              required
              title="Please enter the email address you registered with"
              aria-required="true"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="forgot-new-password">
              New Password
            </label>
            <input
              className="form-input"
              type="password"
              id="forgot-new-password"
              name="new-password"
              placeholder="Create a new strong password"
              required
              minLength={8}
              pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}"
              title="Password must be at least 8 characters and include uppercase, lowercase, a number, and a special character"
              aria-required="true"
              autoComplete="new-password"
            />
            <div
              className="password-hints"
              id="forgot-password-hints"
              role="list"
            >
              <div className="hint-item" role="listitem" id="fp-hint-length">
                <span className="hint-icon" aria-hidden="true">
                  ○
                </span>
                At least 8 characters
              </div>
              <div className="hint-item" role="listitem" id="fp-hint-upper">
                <span className="hint-icon" aria-hidden="true">
                  ○
                </span>
                One uppercase letter
              </div>
              <div className="hint-item" role="listitem" id="fp-hint-number">
                <span className="hint-icon" aria-hidden="true">
                  ○
                </span>
                One number
              </div>
              <div className="hint-item" role="listitem" id="fp-hint-special">
                <span className="hint-icon" aria-hidden="true">
                  ○
                </span>
                One special character
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="forgot-confirm-password">
              Confirm New Password
            </label>
            <input
              className="form-input"
              type="password"
              id="forgot-confirm-password"
              name="confirm-password"
              placeholder="Repeat your new password"
              required
              minLength={8}
              title="Please re-enter your new password"
              aria-required="true"
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <span className="captcha-label">Security Check</span>
            <div className="captcha-box" id="captcha-box">
              <div
                className="captcha-code"
                id="captcha-code-display"
                aria-label={`CAPTCHA code: ${captchaCode}`}
              >
                <span
                  className="captcha-text"
                  aria-hidden="true"
                  id="captcha-text"
                >
                  {captchaCode}
                </span>
              </div>
              <button
                type="button"
                className="captcha-refresh"
                id="captcha-refresh-btn"
                data-action="refresh-captcha"
                aria-label="Refresh CAPTCHA"
                onClick={() => setCaptchaCode(generateCaptcha())}
              >
                ↻
              </button>
            </div>
            <input
              className="captcha-input"
              type="text"
              id="captcha-input"
              name="captcha"
              placeholder="Type the code above"
              required
              autoComplete="off"
              aria-label="Enter the CAPTCHA code shown above"
            />
          </div>

          <button type="submit" className="btn-auth-submit" id="btn-reset-submit">
            Reset Password →
          </button>
        </form>

        <p className="auth-redirect" id="forgot-redirect">
          Remember your password?{' '}
          <a
            href="#login"
            id="link-back-login"
            onClick={(e) => handleNav(e, 'login')}
          >
            Sign in
          </a>
        </p>

        <a
          href="#home"
          className="auth-back-home"
          id="link-back-home"
          onClick={(e) => handleNav(e, 'home')}
        >
          ← Back to Home
        </a>
      </div>
    </main>
  )
}

export default ForgotPasswordPage
