(() => {
  const page = document.querySelector('.duo-page')
  const root = document.querySelector('#duo-quiz')
  if (!page || !root) return

  const testId = page.dataset.testId
  const engagementKey = `murcho-test-engagement:${testId}`
  let test
  let firstPlayer = ''
  let turn = 0
  let questionIndex = 0
  let phase = 'setup'
  const answers = { boy: [], girl: [] }
  const playerOrder = []
  const progressKey = `murcho-duo-progress:${testId}`

  function saveProgress() {
    try { localStorage.setItem(progressKey, JSON.stringify({ version: 1, phase, firstPlayer, turn, questionIndex, answers })) } catch { /* Тест залишається доступним без сховища. */ }
  }

  function clearProgress() {
    try { localStorage.removeItem(progressKey) } catch { /* Тест залишається доступним без сховища. */ }
  }

  function restoreProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(progressKey) || 'null')
      if (saved?.version !== 1 || !['boy', 'girl'].includes(saved.firstPlayer) || !['setup', 'question', 'handoff'].includes(saved.phase)) return false
      const restoredAnswers = { boy: saved.answers?.boy, girl: saved.answers?.girl }
      if (!Array.isArray(restoredAnswers.boy) || !Array.isArray(restoredAnswers.girl)) return false
      for (const player of ['boy', 'girl']) {
        if (restoredAnswers[player].length > test.questionCount || restoredAnswers[player].some((answer, index) => !Number.isInteger(answer) || answer < 0 || answer >= test.questions[index]?.answers.length)) return false
      }
      firstPlayer = saved.firstPlayer
      playerOrder.splice(0, playerOrder.length, firstPlayer, firstPlayer === 'boy' ? 'girl' : 'boy')
      answers.boy = [...restoredAnswers.boy]
      answers.girl = [...restoredAnswers.girl]
      phase = saved.phase
      turn = Number.isInteger(saved.turn) ? saved.turn : 0
      questionIndex = Number.isInteger(saved.questionIndex) ? saved.questionIndex : 0
      const first = playerOrder[0]
      const second = playerOrder[1]
      if (phase === 'setup') return answers.boy.length === 0 && answers.girl.length === 0
      if (phase === 'handoff') return turn === 0 && questionIndex === test.questionCount - 1 && answers[first].length === test.questionCount && answers[second].length === 0
      if (questionIndex < 0 || questionIndex >= test.questionCount) return false
      return turn === 0
        ? answers[first].length === questionIndex && answers[second].length === 0
        : turn === 1 && answers[first].length === test.questionCount && answers[second].length === questionIndex
    } catch { /* Почни тест спочатку, якщо збережений прогрес пошкоджено. */ }
    return false
  }

  function loadEngagement() {
    try {
      const value = JSON.parse(localStorage.getItem(engagementKey) || '{}')
      return {
        likes: Number.isSafeInteger(value.likes) && value.likes > 0 ? value.likes : 0,
        shares: Number.isSafeInteger(value.shares) && value.shares > 0 ? value.shares : 0,
        comments: Number.isSafeInteger(value.comments) && value.comments > 0 ? value.comments : 0,
        liked: value.liked === true,
      }
    } catch {
      return { likes: 0, shares: 0, comments: 0, liked: false }
    }
  }

  function saveEngagement(value) {
    try {
      localStorage.setItem(engagementKey, JSON.stringify(value))
    } catch {
      // The test remains playable when browser storage is unavailable.
    }
  }

  function renderSetup() {
    root.innerHTML = `
      <section class="duo-card">
        <div class="duo-field" role="group" aria-label="Хто відповідатиме першим?">
          <span class="duo-field-label">Хто відповідатиме першим?</span>
          <div class="duo-player-options">
            <button class="duo-player-choice" type="button" data-player="boy" aria-pressed="false">Хлопець</button>
            <button class="duo-player-choice" type="button" data-player="girl" aria-pressed="false">Дівчина</button>
          </div>
        </div>
        <button class="duo-primary" type="button" id="start-first" hidden>Почати тест</button>
      </section>`
    const start = root.querySelector('#start-first')
    root.querySelectorAll('[data-player]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.player === firstPlayer))
      button.addEventListener('click', () => {
        firstPlayer = button.dataset.player
        phase = 'setup'
        root.querySelectorAll('[data-player]').forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)))
        start.hidden = false
        saveProgress()
      })
    })
    start.hidden = !firstPlayer
    start.addEventListener('click', () => {
      if (!firstPlayer) return
      playerOrder.splice(0, playerOrder.length, firstPlayer, firstPlayer === 'boy' ? 'girl' : 'boy')
      turn = 0
      questionIndex = 0
      phase = 'question'
      answers.boy = []
      answers.girl = []
      saveProgress()
      renderQuestion()
    })
  }

  function renderQuestion() {
    const question = test.questions[questionIndex]
    const player = playerOrder[turn]
    const progress = Math.round(((questionIndex + 1) / test.questions.length) * 100)
    root.innerHTML = `
      <section class="duo-card" aria-labelledby="duo-question">
        <div class="duo-progress-label"><span>${player === 'boy' ? 'Хлопець' : 'Дівчина'} відповідає · запитання ${questionIndex + 1} з ${test.questionCount}</span><span>${progress}%</span></div>
        <div class="duo-progress" role="progressbar" aria-label="Прогрес тесту" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div>
        <h3 class="duo-question" id="duo-question" tabindex="-1">${question.text}</h3>
        <div class="duo-answers" role="group" aria-label="Варіанти відповіді">
          ${question.answers.map((answer, index) => `<button class="duo-answer" type="button" data-answer="${index}">${answer}</button>`).join('')}
        </div>
      </section>`
    root.querySelectorAll('[data-answer]').forEach((button) => button.addEventListener('click', () => {
      answers[player].push(Number(button.dataset.answer))
      if (questionIndex < test.questions.length - 1) {
        questionIndex += 1
        phase = 'question'
        saveProgress()
        renderQuestion()
        root.querySelector('#duo-question').focus()
      } else if (turn === 0) {
        phase = 'handoff'
        saveProgress()
        renderHandoff()
      } else {
        clearProgress()
        renderResults()
      }
    }))
  }

  function renderHandoff() {
    const nextPlayer = playerOrder[1]
    root.innerHTML = `
      <section class="duo-card duo-handoff" aria-live="polite">
        <h3>Передай телефон партнеру</h3>
        <p>Тепер відповідатиме ${nextPlayer === 'boy' ? 'хлопець' : 'дівчина'}. Відповіді першого учасника вже збережені на цій сторінці.</p>
        <button class="duo-primary" type="button">Почати тест</button>
      </section>`
    root.querySelector('.duo-primary').addEventListener('click', () => {
      turn = 1
      questionIndex = 0
      phase = 'question'
      saveProgress()
      renderQuestion()
    })
  }

  function renderResults() {
    clearProgress()
    const matches = answers.boy.reduce((sum, answer, index) => sum + Number(answer === answers.girl[index]), 0)
    const percent = Math.round((matches / test.questionCount) * 100)
    let summary
    if (percent >= 75) summary = 'У вас багато спільного! Ви часто однаково дивитеся на ситуації та можете легко знаходити спільні рішення.'
    else if (percent >= 45) summary = 'У вас є чимало спільного, а відмінності можуть стати приводом краще зрозуміти одне одного.'
    else summary = 'Ви по-різному дивитеся на багато ситуацій. Це чудова нагода розпитати одне одного про вибір і знайти нові ідеї разом.'
    const tableRows = test.questions.map((question, index) => `
      <tr><th scope="row">${index + 1}. ${question.text}</th>
      <td>${question.answers[answers.boy[index]]}</td>
      <td>${question.answers[answers.girl[index]]}</td></tr>`).join('')
    const engagement = loadEngagement()
    root.innerHTML = `
      <section class="duo-card duo-result" aria-live="polite">
        <div class="duo-progress-label"><span>Тест завершено</span><span>${test.questionCount} з ${test.questionCount}</span></div>
        <h3>${test.title}</h3>
        <p class="duo-match">Однакових відповідей: ${matches} з ${test.questionCount} · ${percent}%</p>
        <p>${summary}</p>
        <p>Цей тест створений для спільної розмови й не є оцінкою стосунків.</p>
        <div class="duo-table-wrap"><table class="duo-table">
          <caption>Як ви відповіли</caption>
          <thead><tr><th scope="col">Запитання</th><th scope="col">Хлопець</th><th scope="col">Дівчина</th></tr></thead>
          <tbody>${tableRows}</tbody>
        </table></div>
        <a class="duo-back-link" href="../">До тестів для двох</a>
      </section>
      <div class="duo-social-actions" aria-label="Дії з тестом">
        <button class="duo-social-action" type="button" data-action="like" aria-pressed="${engagement.liked}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11s-8.8-5.7-8.8-11A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.8 2.1Z"/></svg>
          <span>Нравится</span>
        </button>
        <button class="duo-social-action" type="button" data-action="share">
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
        // Keep the count of the requested share action if the share sheet closes.
      }
    })
  }

  async function loadTest() {
    try {
      const response = await fetch('../tests.json')
      if (!response.ok) throw new Error()
      const data = await response.json()
      test = data.tests.find((item) => item.id === testId)
      if (!test || test.questions.length !== test.questionCount || test.questions.some((question) => question.answers.length !== test.answerCount)) throw new Error()
      document.title = `${test.title} — Тести для двох — МурЧо`
      page.querySelector('h2').textContent = test.title
      page.querySelector('.duo-intro').textContent = test.description
      const restored = restoreProgress()
      if (!restored) {
        clearProgress()
        firstPlayer = ''
        turn = 0
        questionIndex = 0
        phase = 'setup'
        answers.boy = []
        answers.girl = []
        playerOrder.length = 0
        renderSetup()
      } else if (phase === 'handoff') renderHandoff()
      else if (phase === 'question') renderQuestion()
      else renderSetup()
    } catch {
      root.innerHTML = '<p class="duo-error">Не вдалося завантажити тест. Оновіть сторінку й спробуйте ще раз.</p>'
    }
  }

  loadTest()
})()
