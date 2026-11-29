(() => {
  function read(id) {
    try {
      const saved = JSON.parse(localStorage.getItem(`murcho-quiz-engagement:${id}`) || '{}')
      return {
        likes: Number.isSafeInteger(saved.likes) && saved.likes > 0 ? saved.likes : 0,
        comments: Number.isSafeInteger(saved.comments) && saved.comments > 0 ? saved.comments : 0,
        shares: Number.isSafeInteger(saved.shares) && saved.shares > 0 ? saved.shares : 0,
        liked: saved.liked === true,
      }
    } catch {
      return { likes: 0, comments: 0, shares: 0, liked: false }
    }
  }

  function save(id, engagement) {
    try { localStorage.setItem(`murcho-quiz-engagement:${id}`, JSON.stringify(engagement)) } catch { /* Картки залишаються доступними без сховища. */ }
  }

  document.querySelectorAll('[data-quiz-id]').forEach((card) => {
    const id = card.dataset.quizId
    const engagement = read(id)
    card.querySelector('[data-count="likes"]').textContent = String(engagement.likes)
    card.querySelector('[data-count="comments"]').textContent = String(engagement.comments)
    card.querySelector('[data-count="shares"]').textContent = String(engagement.shares)
    const like = card.querySelector('[data-action="like"]')
    like.setAttribute('aria-pressed', String(engagement.liked))

    like.addEventListener('click', () => {
      engagement.liked = !engagement.liked
      engagement.likes = Math.max(0, engagement.likes + (engagement.liked ? 1 : -1))
      like.setAttribute('aria-pressed', String(engagement.liked))
      card.querySelector('[data-count="likes"]').textContent = String(engagement.likes)
      save(id, engagement)
    })

    card.querySelector('[data-action="share"]').addEventListener('click', async () => {
      const button = card.querySelector('[data-action="share"]')
      engagement.shares += 1
      button.querySelector('[data-count="shares"]').textContent = String(engagement.shares)
      save(id, engagement)
      const shareUrl = new URL(card.querySelector('.card-main').href)
      try {
        if (navigator.share) await navigator.share({ title: card.querySelector('strong').textContent, url: shareUrl.href })
        else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareUrl.href)
        else button.title = 'Посилання на квіз можна скопіювати з адресного рядка'
      } catch { /* Враховуємо натискання, навіть якщо поширення скасовано. */ }
    })
  })
})()
