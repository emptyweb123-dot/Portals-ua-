(() => {
  const main = document.querySelector('main[data-tag]')
  const list = main?.querySelector('.tag-articles')
  if (!main || !list) return

  const publications = [{
    id: 'blue-sky',
    title: 'Чому небо блакитне? Просте пояснення розсіювання світла',
    description: 'Дізнайтеся, як сонячне світло взаємодіє з атмосферою і чому вдень небо здається блакитним.',
    image: '../../../images/blue-sky-science.svg',
    imageAlt: 'Схема сонячного світла, яке розсіюється в атмосфері Землі',
    href: '../../blue-sky/',
    tags: ['physics', 'light', 'atmosphere', 'earth', 'natural-phenomena'],
  }]
  const matching = publications.filter((publication) => publication.tags.includes(main.dataset.tag))

  if (!matching.length) {
    const empty = document.createElement('p')
    empty.className = 'empty'
    empty.textContent = 'За цим тегом публікацій поки немає.'
    list.append(empty)
    return
  }

  matching.forEach((publication) => {
    let stats = { likes: 0, shares: 0, comments: 0 }
    try {
      const saved = JSON.parse(localStorage.getItem(`murcho-article-engagement:${publication.id}`) || '{}')
      stats = {
        likes: Number.isSafeInteger(saved.likes) && saved.likes > 0 ? saved.likes : 0,
        shares: Number.isSafeInteger(saved.shares) && saved.shares > 0 ? saved.shares : 0,
        comments: Number.isSafeInteger(saved.comments) && saved.comments > 0 ? saved.comments : 0,
      }
    } catch { /* Список доступний без локального сховища. */ }

    const card = document.createElement('article')
    card.className = 'tag-publication'
    card.innerHTML = `<a class="tag-publication-main" href="${publication.href}"><span><strong>${publication.title}</strong><span>${publication.description}</span></span><img src="${publication.image}" alt="${publication.imageAlt}"></a><div class="tag-publication-actions" aria-label="Дії з публікацією"><button type="button" aria-label="Вподобати" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11s-8.8-5.7-8.8-11A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.8 2.1Z"/></svg>${stats.likes}</button><a href="${publication.href}#comments" aria-label="Коментарі"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.4a8.5 8.5 0 0 1-8.5 8.5 8.7 8.7 0 0 1-4-.95L3 20l1.25-4.35A8.5 8.5 0 1 1 20.5 11.4Z"/></svg>${stats.comments}</a><button type="button" aria-label="Поділитися" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>${stats.shares}</button></div>`
    list.append(card)
  })
})()
