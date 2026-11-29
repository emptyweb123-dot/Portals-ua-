(() => {
  function render(container, count = 0) {
    if (!container) return null

    const comments = document.createElement('section')
    comments.className = 'shared-comments'
    comments.setAttribute('aria-labelledby', 'shared-comments-title')
    comments.innerHTML = `
      <h3 id="shared-comments-title">Коментарі <span data-count="comments"></span></h3>
      <p>Коментувати можуть лише авторизовані користувачі. Увійдіть до облікового запису, щоб залишити коментар.</p>
      <textarea aria-label="Текст коментаря" placeholder="Напишіть коментар…" disabled></textarea>
      <button type="button" disabled>Надіслати</button>`
    comments.querySelector('[data-count="comments"]').textContent = String(Number.isSafeInteger(count) && count > 0 ? count : 0)
    container.append(comments)
    return comments
  }

  window.MurchoComments = Object.freeze({ render })
})()
