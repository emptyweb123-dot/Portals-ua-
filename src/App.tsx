import { useState } from 'react'
import Icon from './Icon'
import './home.css'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [publicationsOpen, setPublicationsOpen] = useState(false)
  const [category, setCategory] = useState('Стрічка дописів')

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
            <a href="#popular"><Icon name="game" />Популярне</a>
            <a href="#games"><Icon name="brain" />Вікторини та ігри</a>
            <a href="#movies"><Icon name="film" />Кіно</a>
            <section className="menu-publications">
              <button className="menu-section-title" aria-expanded={publicationsOpen} onClick={() => setPublicationsOpen(!publicationsOpen)}>
                Публікації<span className={publicationsOpen ? 'chevron is-open' : 'chevron'} />
              </button>
              {publicationsOpen && (
                <div className="menu-subitems">
                  {['Наука', 'Тварини'].map((item) => (
                    <button key={item} onClick={() => { setCategory(item); setMenuOpen(false) }}>{item}</button>
                  ))}
                </div>
              )}
            </section>
            <a href="#chats"><Icon name="messages" />Спілкування</a>
          </nav>
        </div>
      )}
      <main aria-label={category}></main>
    </div>
  )
}
