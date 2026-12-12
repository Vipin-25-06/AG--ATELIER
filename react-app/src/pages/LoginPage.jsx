import { useRef, useState } from 'react'

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let index = 0; index < 5; index += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

function LoginPage({ onNavigate, onLogin }) {
  const formRef = useRef(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha)
  const [errorMessage, setErrorMessage] = useState('')

  function handleNav(event, page) {
    event.preventDefault()
    onNavigate(page)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')

    const form = formRef.current
    if (form && !form.checkValidity()) {
      form.reportValidity()
      return
    }

    if (
      captchaInput.trim().toUpperCase() !== captchaCode.trim().toUpperCase()
    ) {
      setErrorMessage('Please enter the security code exactly as shown.')
      return
    }

    const result = onLogin(email.trim().toLowerCase(), password)
    if (!result.ok) {
      setErrorMessage(result.error)
      return
    }

    onNavigate('home')
  }

  return (
    <main id="main-content" className="auth-page">
      <div className="auth-card" id="login-card">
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

        <h1 className="auth-title" id="login-title">
          Welcome Back
        </h1>
        <p className="auth-subtitle" id="login-subtitle">
          Sign in to continue to your account.
        </p>

        <form
          className="auth-form"
          id="login-form"
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">
              Email Address
            </label>
            <input
              className="form-input"
              type="email"
              id="login-email"
              name="email"
              placeholder="you@example.com"
              required
              aria-required="true"
              title="Please enter a valid email address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">
              Password
            </label>
            <input
              className="form-input"
              type="password"
              id="login-password"
              name="password"
              placeholder="Your password"
              required
              minLength={8}
              aria-required="true"
              title="Password must be at least 8 characters"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <a
            href="#forgot-password"
            className="auth-forgot-link"
            id="forgot-password-link"
            onClick={(e) => handleNav(e, 'forgot-password')}
          >
            Forgot your password?
          </a>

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
                aria-label="Refresh CAPTCHA code"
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
              aria-describedby="captcha-code-display"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
            />
          </div>

          <a
            href="#account"
            className="btn-auth-submit"
            id="btn-login-submit"
            style={{
              display: 'block',
              textAlign: 'center',
              textDecoration: 'none',
            }}
            onClick={handleSubmit}
          >
            Sign In →
          </a>

          {errorMessage && (
            <p
              className="auth-error"
              role="alert"
              style={{ color: '#ba1a1a', marginTop: '0.75rem' }}
            >
              {errorMessage}
            </p>
          )}
        </form>

        <p className="auth-redirect" id="login-redirect">
          Don&apos;t have an account?{' '}
          <a
            href="#signup"
            id="link-to-signup"
            onClick={(e) => handleNav(e, 'signup')}
          >
            Create one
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

export default LoginPage
