(() => {
  const main = document.querySelector('main[data-tag]')
  const list = main?.querySelector('.tag-articles')
  if (!main || !list) return
  const subscriptionKey = 'murcho-publication-tag-subscriptions'
  const subscribeButton = main.querySelector('.subscribe-tag')
  const filterButtons = [...main.querySelectorAll('.tag-filter')]
  let activeFilter = 'new'

  const publications = [
    {
      "id": "blue-sky",
      "title": "Чому небо блакитне? Просте пояснення розсіювання світла",
      "description": "Дізнайтеся, як сонячне світло взаємодіє з атмосферою і чому вдень небо здається блакитним.",
      "image": "../../../images/blue-sky-science.svg",
      "imageAlt": "Схема сонячного світла, яке розсіюється в атмосфері Землі",
      "href": "../../blue-sky/",
      "publishedAt": "2026-11-29",
      "tags": [
        "physics",
        "light",
        "atmosphere",
        "earth",
        "natural-phenomena"
      ]
    },
    {
      "id": "aurora-lights",
      "title": "Полярне сяйво: як Сонце розфарбовує нічне небо",
      "description": "Дізнайтеся, звідки беруться зелені й рожеві спалахи полярного сяйва та чому їх частіше бачать біля полюсів.",
      "image": "../../../images/aurora-science.svg",
      "imageAlt": "Зелене та фіолетове полярне сяйво над горами",
      "href": "../../aurora-lights/",
      "publishedAt": "2026-11-30",
      "tags": [
        "atmosphere",
        "light",
        "earth",
        "natural-phenomena"
      ]
    },
    {
      "id": "ocean-depths",
      "title": "Що ховається в найглибших океанських западинах?",
      "description": "Пояснюємо, як дослідники вивчають глибини океану, який тиск панує там і як живуть організми без сонячного світла.",
      "image": "../../../images/ocean-depths-science.svg",
      "imageAlt": "Розріз океану з батискафом і шарами глибини",
      "href": "../../ocean-depths/",
      "publishedAt": "2026-11-29T12:00:00",
      "tags": [
        "ocean",
        "earth",
        "natural-phenomena"
      ]
    },
    {
      "id": "pollination-bees",
      "title": "Як бджоли допомагають рослинам утворювати плоди",
      "description": "Просте пояснення запилення: як пилок потрапляє між квітами та чому важливі не лише медоносні бджоли.",
      "image": "../../../images/pollination-bees-science.svg",
      "imageAlt": "Бджола відвідує квітку",
      "href": "../../pollination-bees/",
      "publishedAt": "2026-11-28",
      "tags": [
        "biology",
        "ecology",
        "nature"
      ]
    },
    {
      "id": "sleep-and-brain",
      "title": "Що мозок робить, поки ми спимо?",
      "description": "Розбираємося, як змінюється робота мозку вночі, чому сон важливий для пам’яті та що підтримує режим.",
      "image": "../../../images/sleep-brain-science.svg",
      "imageAlt": "Мозок, місяць і нічне небо",
      "href": "../../sleep-and-brain/",
      "publishedAt": "2026-11-27",
      "tags": [
        "brain",
        "sleep",
        "biology"
      ]
    },
    {
      "id": "black-holes",
      "title": "Чорні діри: що відбувається за горизонтом подій",
      "description": "Пояснюємо, як утворюються чорні діри, що таке горизонт подій і як астрономи знаходять їх.",
      "image": "../../../images/black-holes-science.svg",
      "imageAlt": "Чорна діра з яскравим диском газу",
      "href": "../../black-holes/",
      "publishedAt": "2026-11-26",
      "tags": [
        "space",
        "physics",
        "universe",
        "gravity"
      ]
    }
    ,{
      "id": "how-ai-learns",
      "title": "Як навчається штучний інтелект: просте пояснення",
      "description": "Як алгоритм знаходить закономірності у прикладах і чому іноді помиляється.",
      "image": "../../../images/ai-learning-tech.svg",
      "imageAlt": "Схема навчання штучного інтелекту на прикладах і даних",
      "href": "../../how-ai-learns/",
      "publishedAt": "2026-11-30",
      "tags": ["tech-technology", "tech-ai", "tech-data", "tech-software", "tech-hardware"],
      "technology": true
    },
    {
      "id": "https-safety",
      "title": "Як HTTPS захищає дані під час перегляду сайтів",
      "description": "Що означає замок біля адреси сайту та як шифрується з’єднання.",
      "image": "../../../images/https-safety-tech.svg",
      "imageAlt": "Зашифроване з’єднання між телефоном і вебсайтом",
      "href": "../../https-safety/",
      "publishedAt": "2026-11-29",
      "tags": ["tech-technology", "tech-security", "tech-internet", "tech-software"],
      "technology": true
    },
    {
      "id": "how-gps-works",
      "title": "Як GPS визначає ваше місце на карті",
      "description": "Як сигнали супутників допомагають телефону обчислити місце розташування.",
      "image": "../../../images/gps-navigation-tech.svg",
      "imageAlt": "Телефон отримує сигнали від навігаційних супутників",
      "href": "../../how-gps-works/",
      "publishedAt": "2026-11-28",
      "tags": ["tech-technology", "tech-navigation", "tech-satellites", "tech-hardware"],
      "technology": true
    },
    {
      "id": "battery-basics",
      "title": "Що відбувається всередині акумулятора",
      "description": "Як хімічні процеси зберігають енергію для телефона та інших пристроїв.",
      "image": "../../../images/battery-energy-tech.svg",
      "imageAlt": "Схема руху іонів усередині акумулятора під час заряджання",
      "href": "../../battery-basics/",
      "publishedAt": "2026-11-27",
      "tags": ["tech-technology", "tech-energy", "tech-batteries", "tech-hardware"],
      "technology": true
    },
    {
      "id": "3d-printing",
      "title": "Як працює 3D-друк і що можна створити пошарово",
      "description": "Як принтер створює предмети з цифрової моделі.",
      "image": "../../../images/3d-printing-tech.svg",
      "imageAlt": "3D-принтер створює невеликий предмет тонкими шарами",
      "href": "../../3d-printing/",
      "publishedAt": "2026-11-26",
      "tags": ["tech-technology", "tech-manufacturing", "tech-design", "tech-hardware"],
      "technology": true
    },
    {
      "id": "fridge-odors",
      "title": "Як прибрати неприємний запах із холодильника",
      "description": "Звідки беруться стійкі запахи в холодильнику та як безпечно очистити його й запобігти їх появі.",
      "image": "../../../images/daily-fridge.svg",
      "imageAlt": "Відчинений холодильник із продуктами та свіжими листочками повітря",
      "href": "../../fridge-odors/",
      "publishedAt": "2026-11-30",
      "tags": ["daily-home", "daily-cleaning", "daily-kitchen"],
      "daily": true
    },
    {
      "id": "bread-freshness",
      "title": "Чому хліб черствіє і як довше зберегти його свіжим",
      "description": "Пояснюємо, чому хліб твердіє навіть у пакеті та який спосіб зберігання допоможе уникнути зайвих відходів.",
      "image": "../../../images/daily-bread.svg",
      "imageAlt": "Буханець хліба, скибки та контейнер для зберігання",
      "href": "../../bread-freshness/",
      "publishedAt": "2026-11-29",
      "tags": ["daily-home", "daily-kitchen", "daily-food"],
      "daily": true
    },
    {
      "id": "vegetable-storage",
      "title": "Як зберігати овочі, щоб вони довше залишалися свіжими",
      "description": "Кілька простих правил для зберігання овочів: волога, пакування та продукти, яким краще лежати окремо.",
      "image": "../../../images/daily-vegetables.svg",
      "imageAlt": "Овочі в ящику холодильника та кошику для зберігання",
      "href": "../../vegetable-storage/",
      "publishedAt": "2026-11-28",
      "tags": ["daily-home", "daily-food", "daily-kitchen"],
      "daily": true
    },
    {
      "id": "coffee-stains",
      "title": "Як вивести свіжу пляму від кави з одягу",
      "description": "Що зробити одразу після кавової плями, щоб не втерти її глибше й не закріпити теплом.",
      "image": "../../../images/daily-coffee.svg",
      "imageAlt": "Чашка кави та світла тканина зі свіжою краплею",
      "href": "../../coffee-stains/",
      "publishedAt": "2026-11-27",
      "tags": ["daily-home", "daily-cleaning", "daily-clothes"],
      "daily": true
    },
    {
      "id": "window-condensation",
      "title": "Чому запотівають вікна і як зменшити конденсат",
      "description": "Розбираємося, звідки на вікнах беруться краплі води та як провітрювання допомагає контролювати вологість.",
      "image": "../../../images/daily-windows.svg",
      "imageAlt": "Вікно з краплями конденсату та стрілками циркуляції повітря",
      "href": "../../window-condensation/",
      "publishedAt": "2026-11-26",
      "tags": ["daily-home", "daily-climate", "daily-cleaning"],
      "daily": true
    }

  ]
  const matching = publications.filter((publication) => publication.tags.includes(main.dataset.tag))

  const readSubscriptions = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(subscriptionKey) || '[]')
      return Array.isArray(saved) ? saved.filter((tag) => typeof tag === 'string') : []
    } catch { return [] }
  }
  const saveSubscriptions = (tags) => {
    try { localStorage.setItem(subscriptionKey, JSON.stringify(tags)) } catch { /* Сторінка тегу доступна без локального сховища. */ }
  }
  const readLikes = (id) => {
    try {
      const saved = JSON.parse(localStorage.getItem(`murcho-article-engagement:${id}`) || '{}')
      return Number.isSafeInteger(saved.likes) && saved.likes > 0 ? saved.likes : 0
    } catch { return 0 }
  }
  const refreshSubscriptionButton = () => {
    const subscribed = readSubscriptions().includes(main.dataset.tag)
    subscribeButton.setAttribute('aria-pressed', String(subscribed))
    subscribeButton.textContent = subscribed ? 'Відписатися' : 'Підписатися'
  }

  subscribeButton.addEventListener('click', () => {
    const subscriptions = readSubscriptions()
    const next = subscriptions.includes(main.dataset.tag)
      ? subscriptions.filter((tag) => tag !== main.dataset.tag)
      : [...subscriptions, main.dataset.tag]
    saveSubscriptions(next)
    refreshSubscriptionButton()
  })
  refreshSubscriptionButton()

  const render = () => {
    list.replaceChildren()
    const sorted = [...matching]
    if (activeFilter === 'popular') sorted.sort((a, b) => readLikes(b.id) - readLikes(a.id))
    else sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    if (!sorted.length) {
      const empty = document.createElement('p')
      empty.className = 'empty'
      empty.textContent = 'За цим тегом публікацій поки немає.'
      list.append(empty)
      return
    }

    sorted.forEach((publication) => {
    let stats = { likes: 0, shares: 0, comments: 0 }
    try {
      const saved = JSON.parse(localStorage.getItem(`murcho-article-engagement:${publication.id}`) || '{}')
      stats = {
        likes: Number.isSafeInteger(saved.likes) && saved.likes > 0 ? saved.likes : 0,
        shares: Number.isSafeInteger(saved.shares) && saved.shares > 0 ? saved.shares : 0,
        comments: Number.isSafeInteger(saved.comments) && saved.comments > 0 ? saved.comments : 0,
      }
    } catch { /* Список доступний без локального сховища. */ }

    const card = document.createElement('article')
    card.className = 'tag-publication'
    card.innerHTML = `<a class="tag-publication-main" href="${publication.href}"><span><strong>${publication.title}</strong><span>${publication.description}</span></span><img src="${publication.image}" alt="${publication.imageAlt}"></a><div class="tag-publication-actions" aria-label="Дії з публікацією"><button type="button" aria-label="Вподобати" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.8c0 5.3-8.8 11-8.8 11s-8.8-5.7-8.8-11A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.8 2.1Z"/></svg>${stats.likes}</button><a href="${publication.href}#comments" aria-label="Коментарі"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.4a8.5 8.5 0 0 1-8.5 8.5 8.7 8.7 0 0 1-4-.95L3 20l1.25-4.35A8.5 8.5 0 1 1 20.5 11.4Z"/></svg>${stats.comments}</a><button type="button" aria-label="Поділитися" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>${stats.shares}</button></div>`
      list.append(card)
    })
  }

  filterButtons.forEach((button) => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'new'
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)))
    render()
  }))
  render()
})()
