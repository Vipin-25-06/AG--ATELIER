import { useRef, useState } from 'react'

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let index = 0; index < 5; index += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

function SignupPage({ onNavigate, onSignup }) {
  const formRef = useRef(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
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

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.')
      return
    }

    const result = onSignup({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    })

    if (!result.ok) {
      setErrorMessage(result.error)
      return
    }

    onNavigate('login')
  }

  return (
    <main id="main-content" className="auth-page">
      <div className="auth-card" id="signup-card">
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

        <h1 className="auth-title" id="signup-title">
          Create Account
        </h1>
        <p className="auth-subtitle" id="signup-subtitle">
          Join to enjoy exclusive member benefits.
        </p>

        <form
          className="auth-form"
          id="signup-form"
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label className="form-label" htmlFor="signup-name">
              Full Name
            </label>
            <input
              className="form-input"
              type="text"
              id="signup-name"
              name="name"
              placeholder="Jane Doe"
              required
              minLength={2}
              title="Please enter your full name"
              aria-required="true"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-email">
              Email Address
            </label>
            <input
              className="form-input"
              type="email"
              id="signup-email"
              name="email"
              placeholder="you@example.com"
              required
              title="Please enter a valid email address"
              aria-required="true"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-password">
              Password
            </label>
            <input
              className="form-input"
              type="password"
              id="signup-password"
              name="password"
              placeholder="Create a password"
              required
              minLength={8}
              aria-required="true"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="signup-confirm-password">
              Confirm Password
            </label>
            <input
              className="form-input"
              type="password"
              id="signup-confirm-password"
              name="confirm-password"
              placeholder="Repeat your password"
              required
              minLength={8}
              title="Please re-enter your password"
              aria-required="true"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
            />
          </div>

          <a
            href="#account"
            className="btn-auth-submit"
            id="btn-signup-submit"
            style={{
              display: 'block',
              textAlign: 'center',
              textDecoration: 'none',
            }}
            onClick={handleSubmit}
          >
            Create Account →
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

        <p className="auth-redirect" id="signup-redirect">
          Already have an account?{' '}
          <a
            href="#login"
            id="link-to-login"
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

export default SignupPage
