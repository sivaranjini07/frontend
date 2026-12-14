import { useState } from 'react'

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="register-layout" aria-labelledby="register-title">
      <div className="register-intro">
        <p className="eyebrow">WELCOME TO ORBIT</p>
        <h1 id="register-title">Build better work together.</h1>
        <p className="intro-copy">
          One workspace for ideas, projects, and the people who make them happen.
        </p>
        <ul className="benefits" aria-label="Account benefits">
          <li>
            <span aria-hidden="true">✓</span>
            Free for up to 5 people
          </li>
          <li>
            <span aria-hidden="true">✓</span>
            No credit card required
          </li>
        </ul>
      </div>

      <div className="register-card">
        <h2>Create your account</h2>
        {submitted ? (
          <div className="success-message" role="status">
            <span aria-hidden="true">✓</span>
            <div>
              <strong>Welcome, {form.name || 'there'}!</strong>
              <p>Your account details have been submitted.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Alex Morgan"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Work email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="alex@company.com"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            <button type="submit">Create account</button>
          </form>
        )}

        <p className="terms">
          By continuing, you agree to our <a href="/terms">Terms</a> and{' '}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </div>
    </section>
  )
}

export default Register