import '../style.css'

function Base({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Orbit home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>orbit</span>
        </a>

        <nav className="auth-nav" aria-label="Account navigation">
          <span>Already have an account?</span>
          <a className="login-link" href="/login">Log in</a>
        </nav>
      </header>

      <main className="page-content">{children}</main>
    </div>
  )
}

export default Base