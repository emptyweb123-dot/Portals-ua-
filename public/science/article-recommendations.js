(() => {
  const main = document.querySelector('main[data-article-id]')
  const tags = main?.querySelector('.article-tags')
  if (!main || !tags) return

  const articles = [
    { id: 'blue-sky', title: 'Чому небо блакитне? Просте пояснення розсіювання світла', description: 'Дізнайтеся, як сонячне світло взаємодіє з атмосферою і чому вдень небо здається блакитним.', image: 'blue-sky-science.svg', alt: 'Сонячне світло розсіюється в атмосфері Землі', tags: ['physics', 'light', 'atmosphere', 'earth', 'natural-phenomena'] },
    { id: 'aurora-lights', title: 'Полярне сяйво: як Сонце розфарбовує нічне небо', description: 'Звідки беруться зелені й рожеві спалахи полярного сяйва та чому їх частіше бачать біля полюсів.', image: 'aurora-science.svg', alt: 'Полярне сяйво над горами', tags: ['atmosphere', 'light', 'earth', 'natural-phenomena'] },
    { id: 'ocean-depths', title: 'Що ховається в найглибших океанських западинах?', description: 'Як дослідники вивчають глибини океану, який тиск панує там і як живуть організми без сонячного світла.', image: 'ocean-depths-science.svg', alt: 'Схема океанської западини з батискафом', tags: ['ocean', 'earth', 'natural-phenomena'] },
    { id: 'pollination-bees', title: 'Як бджоли допомагають рослинам утворювати плоди', description: 'Як пилок потрапляє між квітами та чому в запиленні важливі не лише медоносні бджоли.', image: 'pollination-bees-science.svg', alt: 'Бджола запилює квітку', tags: ['biology', 'ecology', 'nature'] },
    { id: 'sleep-and-brain', title: 'Що мозок робить, поки ми спимо?', description: 'Як змінюється робота мозку вночі та чому сон важливий для пам’яті й самопочуття.', image: 'sleep-brain-science.svg', alt: 'Ілюстрація мозку під час сну', tags: ['brain', 'sleep', 'biology'] },
    { id: 'black-holes', title: 'Чорні діри: що відбувається за горизонтом подій', description: 'Як утворюються чорні діри, що таке горизонт подій і як астрономи знаходять їх.', image: 'black-holes-science.svg', alt: 'Чорна діра з диском гарячого газу', tags: ['space', 'physics', 'universe', 'gravity'] },
  ]

  const currentId = main.dataset.articleId
  const current = articles.find((article) => article.id === currentId)
  if (!current) return
  const recommendations = articles
    .filter((article) => article.id !== currentId)
    .map((article) => ({ ...article, score: article.tags.filter((tag) => current.tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'uk'))
    .slice(0, 3)

  const section = document.createElement('section')
  section.className = 'article-recommendations'
  section.setAttribute('aria-labelledby', 'article-recommendations-title')
  section.innerHTML = '<h2 id="article-recommendations-title">Рекомендовані публікації</h2><div class="article-recommendation-list"></div>'
  const list = section.querySelector('.article-recommendation-list')
  for (const article of recommendations) {
    const link = document.createElement('a')
    link.className = 'article-recommendation'
    link.href = `../${article.id}/`
    const copy = document.createElement('span')
    copy.className = 'article-recommendation-copy'
    const title = document.createElement('strong')
    title.textContent = article.title
    const description = document.createElement('span')
    description.textContent = article.description
    const image = document.createElement('img')
    image.src = `../../images/${article.image}`
    image.alt = article.alt
    copy.append(title, description)
    link.append(copy, image)
    list.append(link)
  }
  tags.after(section)
})()
