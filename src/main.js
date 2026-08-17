import './style.css'

const GH_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`

export function renderHeader(activeKey) {
  const el = document.getElementById('siteHeader')
  if (!el) return

  const links = [
    { href: './watches.html', label: 'Watches', key: 'watches' },
    { href: './atelier.html', label: 'Atelier', key: 'atelier' },
    { href: './journal.html', label: 'Journal', key: 'journal' },
    { href: './contact.html', label: 'Contact', key: 'contact' }
  ].map(l => `<a href="${l.href}" ${l.key === activeKey ? 'aria-current="page"' : ''}>${l.label}</a>`).join('')

  el.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="./index.html" aria-label="Meridian home">
        <span class="brand-mark" aria-hidden="true"></span>
        Meridian
      </a>
      <nav class="primary-nav" id="primaryNav" aria-label="Primary">
        ${links}
        <a class="nav-cta" href="./contact.html">Commission</a>
      </nav>
      <button class="menu-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false" aria-controls="primaryNav">
        <span></span><span></span><span></span>
      </button>
    </div>
  `

  const btn = document.getElementById('menuBtn')
  const menu = document.getElementById('primaryNav')

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open')
    btn.setAttribute('aria-expanded', open)
    document.body.style.overflow = open ? 'hidden' : ''
  })

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    document.body.style.overflow = ''
  }))

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open')
      btn.setAttribute('aria-expanded', 'false')
      document.body.style.overflow = ''
      btn.focus()
    }
  })
}

export function renderFooter() {
  const el = document.getElementById('siteFooter')
  if (!el) return

  el.innerHTML = `
    <div class="footer-grid">
      <div>
        <p class="footer-brand">Meridian</p>
        <p class="footer-desc">Independent watchmaking in La Chaux-de-Fonds since 1968. Movements designed and finished in-house.</p>
      </div>
      <div class="footer-col">
        <h4>Collection</h4>
        <ul>
          <li><a href="./watches.html">All watches</a></li>
          <li><a href="./watches.html#one">Meridian One</a></li>
          <li><a href="./watches.html#two">Meridian Two</a></li>
          <li><a href="./watches.html#three">Meridian Three</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Atelier</h4>
        <ul>
          <li><a href="./atelier.html">The workshop</a></li>
          <li><a href="./journal.html">Journal</a></li>
          <li><a href="./contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Atelier</h4>
        <address class="footer-address">
          7, Rue du Parc<br />
          2300 La Chaux-de-Fonds<br />
          Switzerland<br />
          <a href="mailto:atelier@meridian-watch.ch">atelier@meridian-watch.ch</a>
        </address>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2026 Meridian SA · La Chaux-de-Fonds</span>
      <a class="gh-link" href="https://github.com/temidayoxyz/meridian" target="_blank" rel="noopener noreferrer" aria-label="Meridian on GitHub">
        ${GH_ICON} temidayoxyz/meridian
      </a>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.rv')
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in'))
    return
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in')
        obs.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' })
  els.forEach(el => obs.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  form.addEventListener('submit', e => {
    e.preventDefault()
    const btn = form.querySelector('.btn-solid')
    const note = form.querySelector('.form-note')
    btn.textContent = 'Message sent'
    btn.disabled = true
    note.textContent = 'Thank you. We reply to every inquiry within three working days.'
    form.reset()
  })
}
