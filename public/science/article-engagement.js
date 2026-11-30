(() => {
  const main = document.querySelector('main[data-article-id]')
  const actions = document.querySelector('.article-social-actions')
  if (!main || !actions) return

  const storageKey = `murcho-article-engagement:${main.dataset.articleId}`
  let engagement = { likes: 0, shares: 0, comments: 0, views: 0, liked: false }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}')
    engagement = {
      ...engagement,
      likes: Number.isSafeInteger(saved.likes) && saved.likes > 0 ? saved.likes : 0,
      shares: Number.isSafeInteger(saved.shares) && saved.shares > 0 ? saved.shares : 0,
      comments: Number.isSafeInteger(saved.comments) && saved.comments > 0 ? saved.comments : 0,
      views: Number.isSafeInteger(saved.views) && saved.views > 0 ? saved.views : 0,
      liked: saved.liked === true,
    }
  } catch { /* Публікація лишається доступною без локального сховища. */ }

  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(engagement)) } catch { /* Кнопки лишаються доступними без сховища. */ }
  }
  const update = () => {
    actions.querySelector('[data-count="views"]').textContent = String(engagement.views)
    actions.querySelector('[data-action="like"]').setAttribute('aria-pressed', String(engagement.liked))
  }
  const animate = (button) => {
    button.classList.remove('is-activated')
    requestAnimationFrame(() => button.classList.add('is-activated'))
    button.addEventListener('animationend', () => button.classList.remove('is-activated'), { once: true })
  }

  engagement.views += 1
  save()
  update()
  actions.querySelector('[data-action="like"]').addEventListener('click', () => {
    engagement.liked = !engagement.liked
    engagement.likes = Math.max(0, engagement.likes + (engagement.liked ? 1 : -1))
    animate(event.currentTarget)
    save()
    update()
  })
  actions.querySelector('[data-action="share"]').addEventListener('click', async () => {
    engagement.shares += 1
    animate(event.currentTarget)
    save()
    update()

    const shareUrl = new URL(location.href)
    shareUrl.search = ''
    shareUrl.hash = ''
    try {
      if (navigator.share) await navigator.share({ title: document.title, url: shareUrl.href })
      else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareUrl.href)
    } catch { /* Натискання враховане, навіть якщо системне поширення скасували. */ }
  })
})()
