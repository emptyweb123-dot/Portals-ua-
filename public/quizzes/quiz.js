(() => {
  const configNode = document.querySelector('#quiz-config')
  const root = document.querySelector('#quiz')
  if (!configNode || !root) return

  let config
  try {
    config = JSON.parse(configNode.textContent)
    const answerCount = config.expectedCount <= 10 ? 2 : config.expectedCount <= 25 ? 3 : null
    if (!Array.isArray(config.questions) || config.questions.length !== config.expectedCount || config.questions.some((question) => !question.word || !Array.isArray(question.answers) || (answerCount ? question.answers.length !== answerCount : question.answers.length < 4 || question.answers.length > 6) || !Number.isInteger(question.correctAnswer) || question.correctAnswer < 0 || question.correctAnswer >= question.answers.length)) throw new Error()
  } catch {
    root.innerHTML = '<p class="feedback">Не вдалося завантажити квіз. Онови сторінку й спробуй ще раз.</p>'
    return
  }

  let current = 0
  let advanceTimer = null
  const attempts = Array(config.questions.length).fill(null)
  const engagementKey = `murcho-quiz-engagement:${config.id}`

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
    try { localStorage.setItem(engagementKey, JSON.stringify(engagement)) } catch { /* Квіз працює і без сховища. */ }
  }

  const engagement = getEngagement()
  const engagementContainer = document.querySelector('#quiz-engagement')
  const commentsContainer = document.querySelector('#quiz-comments')

  function renderSocialActions() {
    const actions = document.querySelector('#quiz-social-actions')
    if (!actions) return
    actions.innerHTML = `<button class="quiz-social-action" type="button" data-action="like" aria-pressed="${engagement.liked}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11s-8.8-5.7-8.8-11A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.8 2.1Z"/></svg><span>Вподобати</span><span data-count="likes">${engagement.likes}</span></button><a class="quiz-social-action" href="#comments" aria-label="Коментарі"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.4a8.5 8.5 0 0 1-8.5 8.5 8.7 8.7 0 0 1-4-.95L3 20l1.25-4.35A8.5 8.5 0 1 1 20.5 11.4Z"/></svg><span>Коментарі</span><span data-count="comments">${engagement.comments}</span></a><button class="quiz-social-action" type="button" data-action="share"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg><span>Надіслати</span><span data-count="shares">${engagement.shares}</span></button>`
    actions.querySelector('[data-action="like"]').addEventListener('click', (event) => {
      const button = event.currentTarget
      engagement.liked = !engagement.liked
      engagement.likes = Math.max(0, engagement.likes + (engagement.liked ? 1 : -1))
      button.setAttribute('aria-pressed', String(engagement.liked))
      button.querySelector('[data-count="likes"]').textContent = String(engagement.likes)
      saveEngagement(engagement)
    })
    actions.querySelector('[data-action="share"]').addEventListener('click', async (event) => {
      const button = event.currentTarget
      engagement.shares += 1
      button.querySelector('[data-count="shares"]').textContent = String(engagement.shares)
      saveEngagement(engagement)
      const shareUrl = new URL(location.href)
      shareUrl.search = ''
      shareUrl.hash = ''
      try {
        if (navigator.share) await navigator.share({ title: document.title, url: shareUrl.href })
        else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareUrl.href)
        else button.title = 'Посилання на квіз можна скопіювати з адресного рядка'
      } catch { /* Натискання враховане, навіть якщо поширення скасували. */ }
    })
  }
  function renderQuestion() {
    const question = config.questions[current]
    root.innerHTML = `<div class="progress">Слово ${current + 1} з ${config.questions.length}</div><section class="word-card"><strong>${question.word}</strong></section><div class="answers" role="group" aria-label="Варіанти перекладу">${question.answers.map((answer, index) => `<button class="answer" type="button" data-answer="${index}">${answer}</button>`).join('')}</div><p class="feedback" aria-live="polite"></p><div class="next-slot"></div>`
    root.querySelectorAll('[data-answer]').forEach((button) => button.addEventListener('click', () => {
      if (attempts[current]) return
      const picked = Number(button.dataset.answer)
      const correct = question.correctAnswer
      attempts[current] = { picked, correct: picked === correct }
      root.querySelectorAll('[data-answer]').forEach((option, index) => {
        option.disabled = true
        if (index === correct) option.classList.add('is-right')
        if (index === picked && picked !== correct) option.classList.add('is-wrong')
      })
      const feedback = root.querySelector('.feedback')
      if (picked === correct) {
        feedback.textContent = 'Правильно!'
        advanceTimer = setTimeout(next, 650)
      } else {
        feedback.textContent = 'Це неправильна відповідь. Правильний варіант підсвічено зеленим.'
        root.querySelector('.next-slot').innerHTML = '<button class="next" type="button">Далі</button>'
        root.querySelector('.next').addEventListener('click', next)
      }
    }))
  }

  function renderResult() {
    const correctCount = attempts.filter((attempt) => attempt?.correct).length
    const percent = Math.round(correctCount / config.questions.length * 100)
    const rows = config.questions.map((question, index) => {
      const attempt = attempts[index]
      const given = attempt ? question.answers[attempt.picked] : '—'
      const right = question.answers[question.correctAnswer]
      return `<tr><td>${index + 1}. ${question.word}</td><td class="${attempt?.correct ? 'good' : 'bad'}">${given}</td><td>${right}</td><td class="${attempt?.correct ? 'good' : 'bad'}">${attempt?.correct ? 'Правильно' : 'Помилка'}</td></tr>`
    }).join('')
    root.innerHTML = `<section class="result"><div class="progress">Квіз завершено · ${config.questions.length} із ${config.questions.length}</div><h3>Твій результат</h3><p class="score">${correctCount} із ${config.questions.length} · ${percent}%</p><div class="result-table-wrap"><table class="result-table"><thead><tr><th>Слово</th><th>Твоя відповідь</th><th>Правильна відповідь</th><th>Результат</th></tr></thead><tbody>${rows}</tbody></table></div><a class="back-link" href="../">До квізів</a></section>`
    renderSocialActions()
    if (commentsContainer) window.MurchoComments?.render(commentsContainer, engagement.comments)
    if (engagementContainer) engagementContainer.hidden = false
  }

  function next() {
    if (advanceTimer) clearTimeout(advanceTimer)
    current += 1
    if (current < config.questions.length) renderQuestion()
    else renderResult()
  }

  renderQuestion()
})()
