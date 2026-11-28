import Icon from './Icon'
import './home.css'

export default function App() {
  return (
    <div className="portal">
      <header className="top-navigation">
        <button className="menu-button" disabled aria-label="Відкрити меню">
          <span></span><span></span><span></span>
        </button>
        <h1 className="brand">ТУСІВКА</h1>
        <nav className="top-actions" aria-label="Навігація">
          <button disabled aria-label="Пошук"><Icon name="search" /></button>
          <button disabled aria-label="Створити допис"><Icon name="create" /></button>
          <button disabled aria-label="Сповіщення"><Icon name="bell" /></button>
          <button className="top-profile" disabled aria-label="Профіль"><Icon name="profile" /></button>
        </nav>
      </header>
      <main aria-label="Стрічка дописів"></main>
    </div>
  )
}
