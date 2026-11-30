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
  readTime: '4 хв читання',
  href: './science/blue-sky/',
  image: './images/blue-sky-science.svg',
  imageAlt: 'Схема сонячного світла в атмосфері, через яку небо здається блакитним',
  tags: ['physics', 'light', 'atmosphere', 'earth', 'natural-phenomena'],
}]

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
        : 'МурЧо — український розважальний портал'
    const description = isArticle
      ? 'Чому небо здається блакитним? Коротко й зрозуміло пояснюємо, як сонячне світло розсіюється в атмосфері Землі.'
      : route === 'science'
        ? 'Наукові пояснення простими словами: цікаві факти про природу, космос і повсякденні явища.'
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
            <section className="menu-section">
              <button className="menu-section-title" aria-expanded={publicationsOpen} onClick={() => setPublicationsOpen(!publicationsOpen)}>
                Публікації<span className={publicationsOpen ? 'chevron is-open' : 'chevron'} />
              </button>
              {publicationsOpen && (
                <div className="menu-subitems">
                  <a href="./science/">Наука</a>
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
            <div className="article-meta">Наука · 4 хв читання</div>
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
