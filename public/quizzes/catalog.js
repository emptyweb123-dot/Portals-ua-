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

  document.querySelectorAll('[data-quiz-id]').forEach((card) => {
    const id = card.dataset.quizId
    const engagement = read(id)
    card.querySelector('[data-count="likes"]').textContent = String(engagement.likes)
    card.querySelector('[data-count="comments"]').textContent = String(engagement.comments)
    card.querySelector('[data-count="shares"]').textContent = String(engagement.shares)
    const like = card.querySelector('[data-action="like"]')
    like.setAttribute('aria-pressed', String(engagement.liked))
  })
})()
