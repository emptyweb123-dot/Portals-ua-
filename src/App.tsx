import Icon, { type IconName } from './Icon'
import './home.css'

const categories = [
  { icon: 'game', title: 'Мініігри', description: 'Побий свій рекорд' },
  { icon: 'brain', title: 'Вікторини', description: 'Перевір себе' },
  { icon: 'film', title: 'Кіно на вечір', description: 'Що подивитися?' },
  { icon: 'messages', title: 'Спілкування', description: 'Знайди співрозмовника' },
] satisfies { icon: IconName; title: string; description: string }[]

const navigation = [
  { icon: 'home', title: 'Головна' },
  { icon: 'game', title: 'Ігри' },
  { icon: 'create', title: 'Створити' },
  { icon: 'chat', title: 'Чати' },
  { icon: 'profile', title: 'Профіль' },
] satisfies { icon: IconName; title: string }[]

export default function App() {
  return (
    <div className="portal">
      <header className="header">
        <h1 className="brand" aria-label="Тусівка"><span className="brand-blue">ТУС</span><span className="brand-i" aria-hidden="true"><span className="brand-i-stem"></span><span className="brand-i-dot"></span></span><span className="brand-yellow">ВКА</span></h1>
        <div className="header-actions">
          <button disabled aria-label="Сповіщення"><Icon name="bell" /></button>
          <button disabled aria-label="Обліковий запис"><Icon name="account" /></button>
        </div>
      </header>

      <main>
        <div className="search">
          <Icon name="search" />
          <input type="search" aria-label="Пошук" placeholder="Знайти щось цікаве" disabled />
        </div>

        <ul className="filters" aria-label="Добірки">
          {['Для тебе', 'Популярне', 'Нове'].map((filter) => (
            <li key={filter}><button disabled>{filter}</button></li>
          ))}
        </ul>

        <ul className="categories" aria-label="Розділи порталу">
          {categories.map(({ icon, title, description }) => (
            <li key={icon} className={`category category--${icon}`}>
              <Icon name={icon} />
              <h2>{title}</h2>
              <p>{description}</p>
            </li>
          ))}
        </ul>

        <section className="highlights" aria-labelledby="hot-today">
          <h2 id="hot-today">Гаряче сьогодні <span aria-hidden="true">🔥</span></h2>

          <article className="panel">
            <header className="post-header">
              <span className="author"><Icon name="account" /> Анонімний автор</span>
              <span className="post-time">15 хв</span>
            </header>
            <h3>Яку річ до 1000 гривень ви купили й жодного разу не пошкодували?</h3>
            <footer className="post-actions">
              <button className="likes" disabled aria-label="128 уподобань"><Icon name="heart" />128</button>
              <button disabled aria-label="47 коментарів"><Icon name="chat" />47</button>
              <button className="bookmark" disabled aria-label="Зберегти допис"><Icon name="bookmark" /></button>
            </footer>
          </article>

          <article className="panel quiz">
            <p>Вікторина дня</p>
            <h3>Зможеш упізнати 10 фільмів за одним кадром?</h3>
            <button disabled>Почати вікторину</button>
          </article>
        </section>
      </main>

      <nav className="navigation" aria-label="Головне меню">
        <ul>
          {navigation.map(({ icon, title }) => (
            <li key={icon}>
              {icon === 'home' ? (
                <a href="./" aria-current="page"><Icon name={icon} />{title}</a>
              ) : (
                <button disabled><Icon name={icon} />{title}</button>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
