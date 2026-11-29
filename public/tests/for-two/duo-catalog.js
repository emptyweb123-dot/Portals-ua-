(() => {
  const list = document.querySelector('#duo-test-list')
  const status = document.querySelector('#duo-catalog-status')
  if (!list || !status) return

  const labels = { normal: 'Звичайний', medium: 'Середній', hard: 'Складний' }
  const icon = {
    likes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11s-8.8-5.7-8.8-11A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.8 2.1Z"/></svg>',
    comments: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.4a8.5 8.5 0 0 1-8.5 8.5 8.7 8.7 0 0 1-4-.95L3 20l1.25-4.35A8.5 8.5 0 1 1 20.5 11.4Z"/></svg>',
    shares: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  }

  function getCounts(id) {
    try {
      const value = JSON.parse(localStorage.getItem(`murcho-test-engagement:${id}`) || '{}')
      return Object.fromEntries(['likes', 'comments', 'shares'].map((key) => [key, Number.isSafeInteger(value[key]) && value[key] > 0 ? value[key] : 0]))
    } catch {
      return { likes: 0, comments: 0, shares: 0 }
    }
  }

  function render(tests) {
    list.replaceChildren()
    tests.forEach((test) => {
      const counts = getCounts(test.id)
      const card = document.createElement('article')
      card.className = 'duo-test-card'
      card.dataset.id = test.id
      card.dataset.difficulty = test.difficulty
      card.dataset.likes = String(counts.likes)

      const link = document.createElement('a')
      link.className = 'duo-test-main'
      link.href = `./${test.id}/`
      const heading = document.createElement('span')
      heading.className = 'duo-test-heading'
      const title = document.createElement('strong')
      title.textContent = test.title
      const difficulty = document.createElement('span')
      difficulty.className = `duo-difficulty difficulty-${test.difficulty}`
      difficulty.textContent = labels[test.difficulty]
      heading.append(title, difficulty)
      const description = document.createElement('span')
      description.textContent = `${test.questionCount} запитань · ${test.description}`
      link.append(heading, description)

      const actions = document.createElement('div')
      actions.className = 'duo-card-actions'
      actions.setAttribute('aria-label', 'Дії з тестом')
      for (const [key, label] of [['likes', 'Вподобати'], ['comments', 'Коментарі'], ['shares', 'Надіслати']]) {
        const action = key === 'comments' ? document.createElement('a') : document.createElement('button')
        if (key === 'comments') action.href = `./${test.id}/?view=comments`
        else { action.type = 'button'; action.disabled = true }
        action.setAttribute('aria-label', `${label}, ${counts[key]}`)
        action.innerHTML = `${icon[key]}<span>${counts[key]}</span>`
        actions.append(action)
      }
      card.append(link, actions)
      list.append(card)
    })
  }

  fetch('./tests.json').then((response) => {
    if (!response.ok) throw new Error()
    return response.json()
  }).then(({ tests }) => {
    render(tests)
    const buttons = document.querySelectorAll('.duo-filter')
    const applyFilter = (filter) => {
      buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)))
      const cards = [...list.querySelectorAll('.duo-test-card')]
      cards.forEach((card) => { card.hidden = !['all', 'popular'].includes(filter) && card.dataset.difficulty !== filter })
      if (filter === 'popular') {
        cards.sort((a, b) => Number(b.dataset.likes) - Number(a.dataset.likes))
        cards.forEach((card) => list.append(card))
      }
    }
    buttons.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.filter)))
    applyFilter('all')
  }).catch(() => {
    status.textContent = 'Не вдалося завантажити каталог. Оновіть сторінку й спробуйте ще раз.'
  })
})()
