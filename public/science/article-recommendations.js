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
    { id: 'how-ai-learns', title: 'Як навчається штучний інтелект: просте пояснення', description: 'Як алгоритм знаходить закономірності у прикладах і чому іноді помиляється.', image: 'ai-learning-tech.svg', alt: 'Схема навчання штучного інтелекту', tags: ["tech-technology", "tech-ai", "tech-data", "tech-software"] },
    { id: 'https-safety', title: 'Як HTTPS захищає дані під час перегляду сайтів', description: 'Що означає замок біля адреси сайту та як шифрується з’єднання.', image: 'https-safety-tech.svg', alt: 'Зашифроване з’єднання', tags: ["tech-technology", "tech-security", "tech-internet", "tech-software"] },
    { id: 'how-gps-works', title: 'Як GPS визначає ваше місце на карті', description: 'Як сигнали супутників допомагають телефону обчислити місце розташування.', image: 'gps-navigation-tech.svg', alt: 'Телефон отримує сигнали від супутників', tags: ["tech-technology", "tech-navigation", "tech-satellites", "tech-hardware"] },
    { id: 'battery-basics', title: 'Що відбувається всередині акумулятора', description: 'Як хімічні процеси зберігають енергію для телефона та інших пристроїв.', image: 'battery-energy-tech.svg', alt: 'Схема акумулятора', tags: ["tech-technology", "tech-energy", "tech-batteries", "tech-hardware"] },
    { id: '3d-printing', title: 'Як працює 3D-друк і що можна створити пошарово', description: 'Як принтер створює предмети з цифрової моделі.', image: '3d-printing-tech.svg', alt: '3D-принтер створює предмет шарами', tags: ["tech-technology", "tech-manufacturing", "tech-design", "tech-hardware"] },

    { id: "fridge-odors", title: "Як прибрати неприємний запах із холодильника", description: "Звідки беруться стійкі запахи в холодильнику та як безпечно очистити його й запобігти їх появі.", image: "daily-fridge.svg", alt: "Відчинений холодильник із продуктами та свіжими листочками повітря", tags: ["daily-home", "daily-cleaning", "daily-kitchen"], daily: true },
    { id: "bread-freshness", title: "Чому хліб черствіє і як довше зберегти його свіжим", description: "Пояснюємо, чому хліб твердіє навіть у пакеті та який спосіб зберігання допоможе уникнути зайвих відходів.", image: "daily-bread.svg", alt: "Буханець хліба, скибки та контейнер для зберігання", tags: ["daily-home", "daily-kitchen", "daily-food"], daily: true },
    { id: "vegetable-storage", title: "Як зберігати овочі, щоб вони довше залишалися свіжими", description: "Кілька простих правил для зберігання овочів: волога, пакування та продукти, яким краще лежати окремо.", image: "daily-vegetables.svg", alt: "Овочі в ящику холодильника та кошику для зберігання", tags: ["daily-home", "daily-food", "daily-kitchen"], daily: true },
    { id: "coffee-stains", title: "Як вивести свіжу пляму від кави з одягу", description: "Що зробити одразу після кавової плями, щоб не втерти її глибше й не закріпити теплом.", image: "daily-coffee.svg", alt: "Чашка кави та світла тканина зі свіжою краплею", tags: ["daily-home", "daily-cleaning", "daily-clothes"], daily: true },
    { id: "window-condensation", title: "Чому запотівають вікна і як зменшити конденсат", description: "Розбираємося, звідки на вікнах беруться краплі води та як провітрювання допомагає контролювати вологість.", image: "daily-windows.svg", alt: "Вікно з краплями конденсату та стрілками циркуляції повітря", tags: ["daily-home", "daily-climate", "daily-cleaning"], daily: true },
  ]

  const technologyIds = new Set(['how-ai-learns', 'https-safety', 'how-gps-works', 'battery-basics', '3d-printing'])
  const dailyIds = new Set(["fridge-odors", "bread-freshness", "vegetable-storage", "coffee-stains", "window-condensation"])
  const categoryOf = (id) => technologyIds.has(id) ? 'technology' : dailyIds.has(id) ? 'daily' : 'science'
  const currentId = main.dataset.articleId
  const currentCategory = categoryOf(currentId)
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
    const recommendationCategory = categoryOf(article.id)
    link.href = currentCategory === recommendationCategory
      ? `../${article.id}/`
      : `../../${recommendationCategory}/${article.id}/`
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
