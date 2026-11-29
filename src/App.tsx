import { useEffect, useState } from 'react'
import Icon from './Icon'
import './home.css'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [publicationsOpen, setPublicationsOpen] = useState(false)
  const [entertainmentOpen, setEntertainmentOpen] = useState(false)
  const [route, setRoute] = useState(window.location.hash.slice(1))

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

  const articlePreview = (
    <a className="publication-card" href="./science/blue-sky/">
      <img src="./images/blue-sky-science.svg" alt="Схема сонячного світла в атмосфері, через яку небо здається блакитним" />
      <div className="publication-card-copy">
        <h2>Чому небо блакитне?</h2>
        <p>Просте пояснення того, як сонячне світло взаємодіє з атмосферою Землі.</p>
        <span>Наука · 4 хв читання</span>
      </div>
    </a>
  )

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
            <p className="listing-intro">Цікаві явища та наукові пояснення простою мовою.</p>
            {articlePreview}
          </section>
        ) : route === 'animals' ? (
          <section className="science-listing"><h1>Тварини</h1><p className="listing-intro">Невдовзі тут з’являться публікації про тварин.</p></section>
        ) : (
          <section aria-label="Стрічка публікацій">{articlePreview}</section>
        )}
      </main>
    </div>
  )
}
