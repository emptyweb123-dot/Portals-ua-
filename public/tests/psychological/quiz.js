(() => {
  const configNode = document.querySelector('#quiz-config')
  const root = document.querySelector('#quiz')
  if (!configNode || !root) return

  let config
  try {
    config = JSON.parse(configNode.textContent)
    if (!Array.isArray(config.questions) || config.questions.length !== config.expectedCount || config.questions.some((q) => !q.text || !Array.isArray(q.answers) || q.answers.length !== config.answerCount)) throw new Error()
  } catch {
    root.innerHTML = '<p class="quiz-error">Не вдалося завантажити тест. Оновіть сторінку й спробуйте ще раз.</p>'
    return
  }

  let current = 0
  const selected = Array(config.questions.length).fill(null)

  function renderQuestion() {
    const question = config.questions[current]
    const progress = Math.round(((current + 1) / config.questions.length) * 100)
    root.innerHTML = `
      <section class="quiz-card" aria-labelledby="question-text">
        <div class="quiz-progress-label"><span>Питання ${current + 1} з ${config.questions.length}</span><span>${progress}%</span></div>
        <div class="quiz-progress" role="progressbar" aria-label="Прогрес тесту" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div>
        <h3 class="question" id="question-text">${question.text}</h3>
        <div class="answers" role="group" aria-label="Варіанти відповіді">${question.answers.map((answer, index) => `<button class="answer-option" type="button" aria-pressed="${selected[current] === index}" data-answer="${index}">${answer}</button>`).join('')}</div>
        <div class="quiz-controls"><button type="button" data-action="back" ${current === 0 ? 'disabled' : ''}>Назад</button><button type="button" data-action="next" ${selected[current] === null ? 'disabled' : ''}>${current === config.questions.length - 1 ? 'Побачити результат' : 'Далі'}</button></div>
      </section>`
    root.querySelectorAll('[data-answer]').forEach((button) => button.addEventListener('click', () => {
      selected[current] = Number(button.dataset.answer)
      renderQuestion()
      root.querySelector(`[data-answer="${selected[current]}"]`).focus()
    }))
    root.querySelector('[data-action="back"]').addEventListener('click', () => { if (current > 0) { current -= 1; renderQuestion() } })
    root.querySelector('[data-action="next"]').addEventListener('click', () => {
      if (selected[current] === null) return
      if (current === config.questions.length - 1) renderResult()
      else { current += 1; renderQuestion() }
    })
  }

  function renderResult() {
    const counts = Array(config.answerCount).fill(0)
    selected.forEach((answer) => { counts[answer] += 1 })
    const max = Math.max(...counts)
    const winners = counts.flatMap((count, index) => count === max ? [index] : [])
    const outcome = config.results[winners.length === 1 ? winners[0] : 'tie']
    root.innerHTML = `<section class="quiz-card quiz-result" aria-live="polite"><div class="quiz-progress-label"><span>Тест завершено</span><span>${config.questions.length} з ${config.questions.length}</span></div><h3>${outcome.title}</h3><p>${outcome.text}</p><p class="result-note">${config.note}</p><button class="quiz-restart" type="button">Пройти ще раз</button></section>`
    root.querySelector('.quiz-restart').addEventListener('click', () => { current = 0; selected.fill(null); renderQuestion() })
  }

  renderQuestion()
})()
