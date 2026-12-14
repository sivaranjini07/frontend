import './style.css'

document.querySelector('#app').innerHTML = `
  <header>
    <a class="brand" href="#">nova</a>
    <nav aria-label="Main navigation">
      <a href="#features">Features</a>
      <a href="#about">About</a>
    </nav>
    <a class="button small" href="#">Get started</a>
  </header>

  <main>
    <section class="hero">
      <div>
        <h1>Ideas move better together.</h1>
        <p>Nova gives your team one simple place to plan work and make progress.</p>
        <a class="button" href="#features">Start for free →</a>
      </div>
      <div class="card">
        <strong>Website redesign</strong>
        <div class="progress"><span></span></div>
        <small>Tasks: 18 / 25</small>
      </div>
    </section>

    <section class="features" id="features">
      <article><h2>Plan clearly</h2><p>Turn ideas into a simple plan.</p></article>
      <article><h2>Move faster</h2><p>Keep work moving without busywork.</p></article>
      <article><h2>Stay aligned</h2><p>Everyone knows what matters next.</p></article>
    </section>
  </main>

  <footer id="about">© 2026 Nova</footer>
`
