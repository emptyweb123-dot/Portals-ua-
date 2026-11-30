(() => {
  const configNode = document.querySelector('#quiz-config')
  const root = document.querySelector('#quiz')
  if (!configNode || !root) return

  let config
  try {
    config = JSON.parse(configNode.textContent)
    if (!config.id || !Array.isArray(config.questions) || config.questions.length !== config.expectedCount || config.questions.some((q) => !q.text || !Array.isArray(q.answers) || q.answers.length !== config.answerCount)) throw new Error()
  } catch {
    root.innerHTML = '<p class="quiz-error">Не вдалося завантажити тест. Оновіть сторінку й спробуйте ще раз.</p>'
    return
  }

  let current = 0
  const selected = Array(config.questions.length).fill(null)
  const engagementKey = `murcho-test-engagement:${config.id}`
  const progressKey = `murcho-test-progress:${config.id}`

  function saveProgress() {
    try { localStorage.setItem(progressKey, JSON.stringify({ version: 1, current, selected })) } catch { /* Тест працює і без сховища. */ }
  }

  function clearProgress() {
    try { localStorage.removeItem(progressKey) } catch { /* Тест працює і без сховища. */ }
  }

  function restoreProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(progressKey) || 'null')
      if (saved?.version !== 1 || !Array.isArray(saved.selected) || saved.selected.length !== selected.length) return
      saved.selected.forEach((answer, index) => {
        if (Number.isInteger(answer) && answer >= 0 && answer < config.questions[index].answers.length) selected[index] = answer
      })
      current = Number.isInteger(saved.current) ? Math.max(0, Math.min(saved.current, config.questions.length)) : 0
      for (let index = 0; index < current; index += 1) {
        if (selected[index] === null) { current = index; break }
      }
    } catch { /* Почни тест спочатку, якщо збережений прогрес пошкоджено. */ }
  }

  restoreProgress()

  function getEngagement() {
    try {
      const saved = JSON.parse(localStorage.getItem(engagementKey) || '{}')
      return {
        likes: Number.isSafeInteger(saved.likes) && saved.likes > 0 ? saved.likes : 0,
        shares: Number.isSafeInteger(saved.shares) && saved.shares > 0 ? saved.shares : 0,
        comments: Number.isSafeInteger(saved.comments) && saved.comments > 0 ? saved.comments : 0,
        liked: saved.liked === true,
      }
    } catch {
      return { likes: 0, shares: 0, comments: 0, liked: false }
    }
  }

  function saveEngagement(engagement) {
    try {
      localStorage.setItem(engagementKey, JSON.stringify(engagement))
    } catch {
      // Keep the quiz usable when browser storage is unavailable.
    }
  }

  function renderQuestion() {
    const question = config.questions[current]
    const progress = Math.round(((current + 1) / config.questions.length) * 100)
    root.innerHTML = `
      <section class="quiz-card" aria-labelledby="question-text">
        <div class="quiz-progress-label"><span>Питання ${current + 1} з ${config.questions.length}</span><span>${progress}%</span></div>
        <div class="quiz-progress" role="progressbar" aria-label="Прогрес тесту" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div>
        <h3 class="question" id="question-text" tabindex="-1">${question.text}</h3>
        ${question.visual ? `<div class="question-visual" aria-label="Схема до запитання">${question.visual}</div>` : ''}
        <div class="answers" role="group" aria-label="Варіанти відповіді">${question.answers.map((answer, index) => `<button class="answer-option" type="button" aria-pressed="${selected[current] === index}" data-answer="${index}">${answer}</button>`).join('')}</div>
      </section>`
    root.querySelectorAll('[data-answer]').forEach((button) => button.addEventListener('click', () => {
      selected[current] = Number(button.dataset.answer)
      if (current === config.questions.length - 1) {
        renderResult()
        return
      }
      current += 1
      saveProgress()
      renderQuestion()
      root.querySelector('#question-text').focus()
    }))
  }

  function renderResult() {
    clearProgress()
    let outcome
    let score = 0
    if (config.mode === 'scored') {
      score = selected.reduce((total, answer, index) => total + (answer === config.questions[index].correctAnswer ? 1 : 0), 0)
      const ratio = score / config.questions.length
      const band = ratio >= .8 ? 'high' : ratio >= .5 ? 'middle' : 'low'
      outcome = config.results[band]
    } else {
      const counts = Array(config.answerCount).fill(0)
      selected.forEach((answer) => { counts[answer] += 1 })
      const max = Math.max(...counts)
      const winners = counts.flatMap((count, index) => count === max ? [index] : [])
      outcome = config.results[winners.length === 1 ? winners[0] : 'tie']
    }
    const engagement = getEngagement()
    root.innerHTML = `
      <section class="quiz-card quiz-result" aria-live="polite">
        <div class="quiz-progress-label"><span>Тест завершено</span><span>${config.questions.length} з ${config.questions.length}</span></div>
        <h3>${outcome.title}</h3>${config.mode === 'scored' ? `<p class="quiz-score">Правильних відповідей: ${score} з ${config.questions.length}</p>` : ''}<p>${outcome.text}</p><p class="result-note">${config.note}</p>
        <a class="quiz-back-to-tests" href="../">До тестів</a>
      </section>
      <div class="quiz-social-actions" aria-label="Дії з тестом">
        <button class="quiz-social-action" type="button" data-action="like" aria-pressed="${engagement.liked}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11s-8.8-5.7-8.8-11A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.8 2.1Z"/></svg>
          <span>Нравится</span>
        </button>
        <button class="quiz-social-action" type="button" data-action="share">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          <span>Поделиться</span>
        </button>
      </div>`
    window.MurchoComments?.render(root, engagement.comments)

    root.querySelector('[data-action="like"]').addEventListener('click', (event) => {
      const button = event.currentTarget
      engagement.liked = !engagement.liked
      engagement.likes = Math.max(0, engagement.likes + (engagement.liked ? 1 : -1))
      button.classList.add('is-activated')
      saveEngagement(engagement)
      button.setAttribute('aria-pressed', String(engagement.liked))
      button.addEventListener('animationend', () => button.classList.remove('is-activated'), { once: true })
    })

    root.querySelector('[data-action="share"]').addEventListener('click', async (event) => {
      const button = event.currentTarget
      engagement.shares += 1
      button.classList.add('is-activated')
      saveEngagement(engagement)
      button.addEventListener('animationend', () => button.classList.remove('is-activated'), { once: true })
      const shareUrl = new URL(location.href)
      shareUrl.search = ''
      shareUrl.hash = ''
      try {
        if (navigator.share) await navigator.share({ title: document.title, url: shareUrl.href })
        else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareUrl.href)
        else button.setAttribute('title', 'Посилання на тест скопіюйте з адресного рядка')
      } catch {
        // Count the requested share action even if the share sheet is dismissed.
      }
    })
  }

  if (current < config.questions.length) renderQuestion()
  else renderResult()
})()
