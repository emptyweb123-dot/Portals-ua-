(() => {
  if (new URLSearchParams(location.search).get('view') !== 'comments') return

  const main = document.querySelector('main')
  const heading = main?.querySelector('h1, h2')
  const description = main?.querySelector('.intro, .quiz-intro, .duo-intro, .description')
  if (!main || !heading) return

  let quizId = ''
  try {
    const config = JSON.parse(document.querySelector('#quiz-config')?.textContent || '{}')
    quizId = config.id || ''
  } catch { /* Use the page's data attribute when no quiz config exists. */ }
  const isArticle = location.pathname.includes('/science/')
  const id = quizId || main.dataset.testId || main.dataset.articleId || ''
  const isQuiz = location.pathname.includes('/quizzes/')
  const storageKey = `murcho-${isQuiz ? 'quiz' : isArticle ? 'article' : 'test'}-engagement:${id}`
  let count = 0
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}')
    count = Number.isSafeInteger(saved.comments) && saved.comments > 0 ? saved.comments : 0
  } catch { /* The comments view stays available if storage cannot be read. */ }

  const title = heading.textContent.trim()
  const summary = description?.textContent.trim() || ''
  const backLabel = isQuiz ? 'До квізів' : isArticle ? 'До публікації' : 'До тестів'
  main.classList.add('comments-page')
  main.replaceChildren()

  const intro = document.createElement('section')
  intro.className = 'comments-page-heading'
  const titleElement = document.createElement('h2')
  titleElement.textContent = title
  const summaryElement = document.createElement('p')
  summaryElement.textContent = summary
  intro.append(titleElement, summaryElement)

  const back = document.createElement('a')
  back.className = 'comments-page-back'
  back.href = location.pathname
  back.textContent = backLabel

  const comments = document.createElement('div')
  comments.id = 'comments'
  main.append(intro, back, comments)
  window.MurchoComments?.render(comments, count)
})()
