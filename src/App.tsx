import { useEffect, useState } from 'react'
import Icon from './Icon'
import './home.css'

const TAG_SUBSCRIPTION_KEY = 'murcho-publication-tag-subscriptions'
const PUBLICATIONS = [{
  id: 'blue-sky',
  title: 'Чому небо блакитне? Просте пояснення розсіювання світла',
  description: 'Дізнайтеся, як сонячне світло взаємодіє з атмосферою і чому вдень небо здається блакитним.',
  category: 'Наука',
  categoryClass: 'category-science',
  publishedAt: '2026-11-29',
  href: './science/blue-sky/',
  image: './images/blue-sky-science.svg',
  imageAlt: 'Схема сонячного світла в атмосфері, через яку небо здається блакитним',
  tags: ['physics', 'light', 'atmosphere', 'earth', 'natural-phenomena'],
},
  { id: 'aurora-lights', title: 'Полярне сяйво: як Сонце розфарбовує нічне небо', description: 'Дізнайтеся, звідки беруться зелені й рожеві спалахи полярного сяйва та чому їх частіше бачать біля полюсів.', category: 'Наука', categoryClass: 'category-science', publishedAt: '2026-11-30', href: './science/aurora-lights/', image: './images/aurora-science.svg', imageAlt: 'Рендерна ілюстрація зеленого та фіолетового полярного сяйва над горами', tags: ['atmosphere', 'light', 'earth', 'natural-phenomena'] },
  { id: 'ocean-depths', title: 'Що ховається в найглибших океанських западинах?', description: 'Пояснюємо, як дослідники вивчають глибини океану, який тиск панує там і як живуть організми без сонячного світла.', category: 'Наука', categoryClass: 'category-science', publishedAt: '2026-11-29T12:00:00', href: './science/ocean-depths/', image: './images/ocean-depths-science.svg', imageAlt: 'Схематичний розріз океану з батискафом і шарами глибини', tags: ['ocean', 'earth', 'natural-phenomena'] },
  { id: 'pollination-bees', title: 'Як бджоли допомагають рослинам утворювати плоди', description: 'Просте пояснення запилення: як пилок потрапляє між квітами та чому в цій роботі важливі не лише медоносні бджоли.', category: 'Наука', categoryClass: 'category-science', publishedAt: '2026-11-28', href: './science/pollination-bees/', image: './images/pollination-bees-science.svg', imageAlt: 'Бджола відвідує квітку, а на її лапках видно пилок', tags: ['biology', 'ecology', 'nature'] },
  { id: 'sleep-and-brain', title: 'Що мозок робить, поки ми спимо?', description: 'Розбираємося, як змінюється робота мозку вночі, чому сон важливий для пам’яті та що підтримує здоровий режим.', category: 'Наука', categoryClass: 'category-science', publishedAt: '2026-11-27', href: './science/sleep-and-brain/', image: './images/sleep-brain-science.svg', imageAlt: 'Нічна ілюстрація мозку, місяця та спокійних хвиль сну', tags: ['brain', 'sleep', 'biology'] },
  { id: 'black-holes', title: 'Чорні діри: що відбувається за горизонтом подій', description: 'Пояснюємо, як утворюються чорні діри, що таке горизонт подій і як астрономи знаходять об’єкти, які не випромінюють світло.', category: 'Наука', categoryClass: 'category-science', publishedAt: '2026-11-26', href: './science/black-holes/', image: './images/black-holes-science.svg', imageAlt: 'Ілюстрація чорної діри з яскравим диском гарячого газу та викривленими зоряними променями', tags: ['space', 'physics', 'universe', 'gravity'] },
  { id: 'how-ai-learns', title: 'Як навчається штучний інтелект: просте пояснення', description: 'Розбираємося, як алгоритм знаходить закономірності у прикладах і звідки беруться помилки.', category: 'Технології', categoryClass: 'category-technology', publishedAt: '2026-11-30', href: './technology/how-ai-learns/', image: './images/ai-learning-tech.svg', imageAlt: 'Схема навчання штучного інтелекту на прикладах і даних', tags: ["tech-technology", "tech-ai", "tech-data", "tech-software"] },
  { id: 'https-safety', title: 'Як HTTPS захищає дані під час перегляду сайтів', description: 'Що означає замок біля адреси сайту, як шифрується з’єднання і чого HTTPS не гарантує.', category: 'Технології', categoryClass: 'category-technology', publishedAt: '2026-11-29', href: './technology/https-safety/', image: './images/https-safety-tech.svg', imageAlt: 'Зашифроване з’єднання між телефоном і вебсайтом', tags: ["tech-technology", "tech-security", "tech-internet", "tech-software"] },
  { id: 'how-gps-works', title: 'Як GPS визначає ваше місце на карті', description: 'Як сигнали кількох супутників допомагають телефону обчислити ваше місце розташування.', category: 'Технології', categoryClass: 'category-technology', publishedAt: '2026-11-28', href: './technology/how-gps-works/', image: './images/gps-navigation-tech.svg', imageAlt: 'Телефон визначає положення за сигналами навігаційних супутників', tags: ["tech-technology", "tech-navigation", "tech-satellites", "tech-hardware"] },
  { id: 'battery-basics', title: 'Що відбувається всередині акумулятора', description: 'Зрозуміло про анод, катод та іони: як акумулятор зберігає енергію і старіє.', category: 'Технології', categoryClass: 'category-technology', publishedAt: '2026-11-27', href: './technology/battery-basics/', image: './images/battery-energy-tech.svg', imageAlt: 'Схема руху іонів усередині акумулятора під час заряджання', tags: ["tech-technology", "tech-energy", "tech-batteries", "tech-hardware"] },
  { id: '3d-printing', title: 'Як працює 3D-друк і що можна створити пошарово', description: 'Від цифрової моделі до готової деталі: як принтер будує об’єкт шарами.', category: 'Технології', categoryClass: 'category-technology', publishedAt: '2026-11-26', href: './technology/3d-printing/', image: './images/3d-printing-tech.svg', imageAlt: '3D-принтер створює невеликий предмет тонкими шарами', tags: ["tech-technology", "tech-manufacturing", "tech-design", "tech-hardware"] },
  { id: 'fridge-odors', title: "Як прибрати неприємний запах із холодильника", description: "Звідки беруться стійкі запахи в холодильнику та як безпечно очистити його й запобігти їх появі.", category: 'На кожен день', categoryClass: 'category-daily', publishedAt: '2026-11-30', href: './daily/fridge-odors/', image: './images/daily-fridge.svg', imageAlt: "Відчинений холодильник із продуктами та свіжими листочками повітря", tags: ["daily-home", "daily-cleaning", "daily-kitchen"] },
  { id: 'bread-freshness', title: "Чому хліб черствіє і як довше зберегти його свіжим", description: "Пояснюємо, чому хліб твердіє навіть у пакеті та який спосіб зберігання допоможе уникнути зайвих відходів.", category: 'На кожен день', categoryClass: 'category-daily', publishedAt: '2026-11-29', href: './daily/bread-freshness/', image: './images/daily-bread.svg', imageAlt: "Буханець хліба, скибки та контейнер для зберігання", tags: ["daily-home", "daily-kitchen", "daily-food"] },
  { id: 'vegetable-storage', title: "Як зберігати овочі, щоб вони довше залишалися свіжими", description: "Кілька простих правил для зберігання овочів: волога, пакування та продукти, яким краще лежати окремо.", category: 'На кожен день', categoryClass: 'category-daily', publishedAt: '2026-11-28', href: './daily/vegetable-storage/', image: './images/daily-vegetables.svg', imageAlt: "Овочі в ящику холодильника та кошику для зберігання", tags: ["daily-home", "daily-food", "daily-kitchen"] },
  { id: 'coffee-stains', title: "Як вивести свіжу пляму від кави з одягу", description: "Що зробити одразу після кавової плями, щоб не втерти її глибше й не закріпити теплом.", category: 'На кожен день', categoryClass: 'category-daily', publishedAt: '2026-11-27', href: './daily/coffee-stains/', image: './images/daily-coffee.svg', imageAlt: "Чашка кави та світла тканина зі свіжою краплею", tags: ["daily-home", "daily-cleaning", "daily-clothes"] },
  { id: 'window-condensation', title: "Чому запотівають вікна і як зменшити конденсат", description: "Розбираємося, звідки на вікнах беруться краплі води та як провітрювання допомагає контролювати вологість.", category: 'На кожен день', categoryClass: 'category-daily', publishedAt: '2026-11-26', href: './daily/window-condensation/', image: './images/daily-windows.svg', imageAlt: "Вікно з краплями конденсату та стрілками циркуляції повітря", tags: ["daily-home", "daily-climate", "daily-cleaning"] },

]

function readSubscriptions() {
  try {
    const tags: unknown = JSON.parse(localStorage.getItem(TAG_SUBSCRIPTION_KEY) || '[]')
    return Array.isArray(tags) ? tags.filter((tag): tag is string => typeof tag === 'string') : []
  } catch { return [] }
}

function getPublicationStats(id: string) {
  try {
    const saved = JSON.parse(localStorage.getItem(`murcho-article-engagement:${id}`) || '{}')
    return { likes: Number.isSafeInteger(saved.likes) && saved.likes > 0 ? saved.likes : 0, comments: Number.isSafeInteger(saved.comments) && saved.comments > 0 ? saved.comments : 0, shares: Number.isSafeInteger(saved.shares) && saved.shares > 0 ? saved.shares : 0 }
  } catch { return { likes: 0, comments: 0, shares: 0 } }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [publicationsOpen, setPublicationsOpen] = useState(false)
  const [entertainmentOpen, setEntertainmentOpen] = useState(false)
  const [route, setRoute] = useState(window.location.hash.slice(1))
  const [feedFilter, setFeedFilter] = useState('new')
  const [subscriptions, setSubscriptions] = useState<string[]>(readSubscriptions)

  useEffect(() => {
    const refreshSubscriptions = () => setSubscriptions(readSubscriptions())
    window.addEventListener('storage', refreshSubscriptions)
    window.addEventListener('pageshow', refreshSubscriptions)
    return () => {
      window.removeEventListener('storage', refreshSubscriptions)
      window.removeEventListener('pageshow', refreshSubscriptions)
    }
  }, [])

  useEffect(() => {
    const syncRoute = () => setRoute(window.location.hash.slice(1))
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  useEffect(() => {
    const isArticle = route === 'science/why-sky-blue'
    document.title = isArticle
      ? 'Чому небо блакитне: просте пояснення розсіювання світла — МурЧо'
      : route === 'science'
        ? 'Наука — цікаві пояснення від МурЧо'
        : route === 'technology'
          ? 'Технології — просто про цифровий світ і винаходи | МурЧо'
          : 'МурЧо — український розважальний портал'
    const description = isArticle
      ? 'Чому небо здається блакитним? Коротко й зрозуміло пояснюємо, як сонячне світло розсіюється в атмосфері Землі.'
      : route === 'science'
        ? 'Наукові пояснення простими словами: цікаві факти про природу, космос і повсякденні явища.'
        : route === 'technology'
          ? 'Публікації про сучасні технології, цифрову безпеку, штучний інтелект і винаходи простими словами.'
          : 'Розважальний портал українською мовою: мініігри, вікторини, кіно та спілкування.'
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    meta.content = description
  }, [route])

  const sourcePublications = route === 'science'
    ? PUBLICATIONS.filter((publication) => publication.category === 'Наука')
    : route === 'technology'
      ? PUBLICATIONS.filter((publication) => publication.category === 'Технології')
    : route === 'animals'
      ? PUBLICATIONS.filter((publication) => publication.category === 'Тварини')
      : PUBLICATIONS
  const subscribedFeed = feedFilter === 'for-you' && subscriptions.length > 0
    ? sourcePublications.filter((publication) => publication.tags.some((tag) => subscriptions.includes(tag)))
    : sourcePublications
  const sortPopular = route !== 'science' && (feedFilter === 'popular' || (feedFilter === 'for-you' && subscriptions.length === 0))
  const visiblePublications = [...subscribedFeed].sort((a, b) => sortPopular
    ? getPublicationStats(b.id).likes - getPublicationStats(a.id).likes
    : b.publishedAt.localeCompare(a.publishedAt))
  const articlePreview = visiblePublications.map((publication) => {
    const stats = getPublicationStats(publication.id)
    return (
      <article className="publication-card" key={publication.id}>
        <a className="publication-card-main" href={publication.href}>
          <div className="publication-card-copy">
            <span className={`publication-category ${publication.categoryClass}`}>{publication.category}</span>
            <h2>{publication.title}</h2>
            <p>{publication.description}</p>
          </div>
          <img src={publication.image} alt={publication.imageAlt} />
        </a>
        <div className="publication-card-actions" aria-label="Дії з публікацією">
          <button type="button" aria-label="Вподобати" disabled><Icon name="heart" />{stats.likes}</button>
          <a href={`${publication.href}#comments`} aria-label="Коментарі"><Icon name="chat" />{stats.comments}</a>
          <button type="button" aria-label="Поділитися" disabled><svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>{stats.shares}</button>
        </div>
      </article>
    )
  })

  return (
    <div className="portal">
      <header className="top-navigation">
        <button className="menu-button" aria-label="Відкрити меню" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <h1 className="brand"><span className="brand-blue">Мур</span><span className="brand-yellow">Чо</span></h1>
        <nav className="top-actions" aria-label="Навігація">
          <button disabled aria-label="Створити допис"><Icon name="create" /></button>
          <button disabled aria-label="Сповіщення"><Icon name="bell" /></button>
          <button className="top-profile" disabled aria-label="Профіль"><Icon name="profile" /></button>
        </nav>
      </header>
      <div className="feed-search">Пошук</div>
      {menuOpen && (
        <div className="drawer-layer">
          <button className="drawer-backdrop" aria-label="Закрити меню" onClick={() => setMenuOpen(false)} />
          <nav className="side-menu" aria-label="Основне меню">
            <a href="./" aria-current="page"><Icon name="home" />Головна</a>
            <a href="./daily/"><svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h7" /></svg>На кожен день</a>
            <a href="./calculators/index.html"><svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="2" /><path d="M8 6.5h8v3H8zM8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" /></svg>Калькулятори</a>
            <section className="menu-section">
              <button className="menu-section-title" aria-expanded={publicationsOpen} onClick={() => setPublicationsOpen(!publicationsOpen)}>
                Публікації<span className={publicationsOpen ? 'chevron is-open' : 'chevron'} />
              </button>
              {publicationsOpen && (
                <div className="menu-subitems">
                  <a href="./science/">Наука</a>
                  <a href="./technology/">Технології</a>
                  <a href="./#animals">Тварини</a>
                </div>
              )}
            </section>
            <section className="menu-section">
              <button className="menu-section-title" aria-expanded={entertainmentOpen} onClick={() => setEntertainmentOpen(!entertainmentOpen)}>
                Розваги<span className={entertainmentOpen ? 'chevron is-open' : 'chevron'} />
              </button>
              {entertainmentOpen && (
                <div className="menu-subitems">
                  {['Квізи', 'Тести'].map((item) => (
                    <a key={item} href={item === 'Тести' ? './tests/' : './quizzes/'}>{item}</a>
                  ))}
                </div>
              )}
            </section>
          </nav>
        </div>
      )}
      <main className="publication-content" aria-label="Публікації">
        {route === 'science/why-sky-blue' ? (
          <article className="science-article">
            <a className="back-link" href="./science/">← До категорії «Наука»</a>
            <h1>Чому небо блакитне?</h1>
            <p className="article-description">Просте пояснення того, як сонячне світло взаємодіє з атмосферою Землі та чому вдень ми бачимо над собою блакитний колір.</p>
            <img className="article-image" src="./images/blue-sky-science.svg" alt="Сонячне світло проходить крізь атмосферу: короткі блакитні хвилі розсіюються в різні боки" />
            <div className="article-body">
              <p>Сонячне світло здається білим, але насправді складається з хвиль різної довжини — від червоних до фіолетових. Коли світло входить в атмосферу, воно зустрічає молекули газів і дуже дрібні частинки.</p>
              <h2>Атмосфера розсіює світло</h2>
              <p>Молекули повітря сильніше розсіюють короткі хвилі, ніж довгі. Блакитне світло має коротшу хвилю, ніж червоне, тому воно розлітається по небу в різні боки й потрапляє до наших очей не лише прямо від Сонця.</p>
              <h2>Чому не фіолетове?</h2>
              <p>Фіолетове світло також добре розсіюється. Та Сонце випромінює його менше, частину поглинає верхня атмосфера, а людські очі чутливіші до блакитних відтінків. Разом це робить небо для нас переважно блакитним.</p>
              <h2>А під час заходу?</h2>
              <p>Коли Сонце низько над горизонтом, його світлу доводиться проходити крізь більший шар атмосфери. Значна частина блакитного світла розсіюється вбік, а до нас доходить більше червоних і помаранчевих відтінків — тому захід часто забарвлює небо в теплі кольори.</p>
              <p>Отже, блакитне небо — це результат взаємодії сонячного світла з повітрям, а не власний колір атмосфери.</p>
            </div>
          </article>
        ) : route === 'science' ? (
          <section className="science-listing">
            <h1>Наука</h1>
            {articlePreview}
          </section>
        ) : route === 'technology' ? (
          <section className="science-listing">
            <h1>Технології</h1>
            {articlePreview}
          </section>
        ) : route === 'animals' ? (
          <section className="science-listing"><h1>Тварини</h1><p className="listing-intro">Невдовзі тут з’являться публікації про тварин.</p>{articlePreview}</section>
        ) : (
          <section className="home-feed" aria-label="Стрічка публікацій">
            <div className="feed-filters" role="group" aria-label="Фільтр публікацій">
              <button type="button" aria-pressed={feedFilter === 'for-you'} onClick={() => setFeedFilter('for-you')}>Для вас</button>
              <button type="button" aria-pressed={feedFilter === 'popular'} onClick={() => setFeedFilter('popular')}>Популярні</button>
              <button type="button" aria-pressed={feedFilter === 'new'} onClick={() => setFeedFilter('new')}>Нові</button>
            </div>
            {articlePreview}
          </section>
        )}
      </main>
    </div>
  )
}
