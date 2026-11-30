(() => {
  const scriptUrl = document.currentScript?.src
  if (!scriptUrl) return
  const siteRoot = new URL('.', scriptUrl)
  const link = (path) => new URL(path, siteRoot).href
  const drawer = document.querySelector('.drawer-layer')
  if (!drawer) return

  drawer.innerHTML = `
    <button class="drawer-backdrop" aria-label="Закрити меню"></button>
    <nav class="side-menu" aria-label="Основне меню">
      <a href="${link('')}" data-home><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 11l10-8 10 8M5 10v11h5v-7h4v7h5V10"/></svg>Головна</a>
      <a href="${link('daily/')}" data-daily><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h7"/></svg>На кожен день</a>
      <a href="${link('calculators/index.html')}" data-calculators><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M8 6.5h8v3H8zM8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/></svg>Калькулятори</a>
      <section class="menu-section">
        <button class="menu-section-title" aria-expanded="true">Публікації<span class="chevron is-open"></span></button>
        <div class="menu-subitems"><a href="${link('science/')}">Наука</a><a href="${link('technology/')}">Технології</a><a href="${link('#animals')}">Тварини</a></div>
      </section>
      <section class="menu-section">
        <button class="menu-section-title" aria-expanded="false">Розваги<span class="chevron"></span></button>
        <div class="menu-subitems" hidden><a href="${link('quizzes/')}">Квізи</a><a href="${link('tests/')}">Тести</a></div>
      </section>
    </nav>`

  const toggleMenu = (open) => {
    drawer.classList.toggle('is-open', open)
    document.querySelector('.menu-button')?.setAttribute('aria-expanded', String(open))
  }
  document.querySelector('.menu-button')?.addEventListener('click', () => {
    toggleMenu(document.querySelector('.menu-button')?.getAttribute('aria-expanded') !== 'true')
  })
  drawer.querySelector('.drawer-backdrop')?.addEventListener('click', () => toggleMenu(false))
  drawer.querySelectorAll('.menu-section-title').forEach((button) => {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true'
      button.setAttribute('aria-expanded', String(open))
      button.nextElementSibling.hidden = !open
      button.querySelector('.chevron')?.classList.toggle('is-open', open)
    })
  })
})()
