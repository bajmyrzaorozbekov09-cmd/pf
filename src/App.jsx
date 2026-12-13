import { useState } from 'react'
import './App.css'
import { useCountUp, usePageMotion, useReveal, useTyping } from './effects'

const WHATSAPP = 'https://wa.me/996706014309'
const TELEGRAM = 'https://t.me/+996502014309'
// Положи своё фото в public/profile.jpg — оно появится само
const PHOTO = '/profile.jpg'
const NAME = 'Баймырза'
const YEAR = new Date().getFullYear()

const roles = [
  'Frontend-разработчик',
  'React-разработчик',
  'Делаю веб-приложения',
  'Создаю браузерные игры',
]

const projects = [
  {
    num: '01',
    title: 'Nexus Battle',
    type: 'Фитнес-платформа · главный проект',
    text: 'Соревновательная платформа для тренировок: камера считает упражнения через MediaPipe, игроки бьются в дуэлях, растут в рейтинге и открывают достижения. Есть друзья, профили с фото, админ-панель с 2FA, тёмная и светлая темы, несколько языков и установка как приложение (PWA).',
    tags: ['React', 'Firebase', 'Firestore', 'MediaPipe', 'React Router', 'PWA'],
    link: 'https://final-d5125.web.app',
    featured: true,
  },
  {
    num: '02',
    link: '/projects/mafia/',
    title: 'Мафия онлайн',
    type: 'Многопользовательская игра',
    text: 'Игра «Мафия» по сети: создаёшь комнату, делишься кодом с друзьями, роли раздаются случайно. Ночные действия, проверки шерифа и голосование днём синхронизируются между игроками в реальном времени.',
    tags: ['React', 'Supabase', 'Realtime', 'Auth'],
  },
  {
    num: '03',
    link: '/projects/news/',
    title: 'Новостной портал',
    type: 'Медиа-сайт',
    text: 'Сайт новостей с переключением русского и английского языка, бегущей строкой срочных новостей, виджетами погоды, курсов валют и рынков.',
    tags: ['React', 'i18n', 'CSS Grid'],
  },
  {
    num: '04',
    link: '/projects/nexa/',
    title: 'Nexa — Creative Studio',
    type: 'Лендинг агентства',
    text: 'Сайт креативной студии с фильтром работ по категориям, адаптивным мобильным меню и яркими градиентными карточками.',
    tags: ['React', 'CSS', 'Адаптив'],
  },
  {
    num: '05',
    link: '/projects/catalog/',
    title: 'Каталог товаров',
    type: 'Многостраничное приложение',
    text: 'Магазин с несколькими страницами, карточками товаров, отдельной страницей для каждого товара по ссылке и страницей 404.',
    tags: ['React', 'React Router', 'Динамические маршруты'],
  },
  {
    num: '06',
    link: '/projects/creative/',
    title: 'Creative Portfolio',
    type: 'Концепт портфолио',
    text: 'Минималистичный сайт-визитка с плавными появлениями блоков при прокрутке, светящимся фоном и иконками.',
    tags: ['React', 'Framer Motion', 'Lucide'],
  },
]

const skills = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'React Router', 'Vite',
  'Firebase', 'Supabase', 'Адаптивная вёрстка', 'Git', 'Framer Motion', 'Figma',
]

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/></svg>
  )
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.9 4.6 18.8 19c-.2 1-.9 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L7 13l-4.6-1.4c-1-.3-1-1 .2-1.5l18-6.9c.8-.3 1.6.2 1.3 1.4Z"/></svg>
  )
}

function Photo() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="photo-zone">
      <div className="photo-glow" />
      <div className="photo-wrap">
        <div className="photo-ring" />
        <div className="photo">
          {failed ? (
            <div className="photo-fallback">Б</div>
          ) : (
            <img src={PHOTO} alt={`Фото: ${NAME}`} onError={() => setFailed(true)} />
          )}
        </div>
        <span className="status"><i /> Открыт к работе</span>
      </div>
    </div>
  )
}

function Stat({ value, suffix = '', label }) {
  const [ref, n] = useCountUp(value)
  return (
    <div ref={ref} className="stat">
      <strong>{n}{suffix}</strong>
      <span>{label}</span>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const typed = useTyping(roles)
  usePageMotion()
  useReveal()

  const close = () => setMenuOpen(false)

  return (
    <div className="site ready">
      <div className="progress" />

      <div className="bg" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
      </div>

      <header className="nav">
        <a href="#top" className="logo" onClick={close}>
          <span className="logo-mark">Б</span> {NAME}
        </a>
        <button
          className={`burger${menuOpen ? ' open' : ''}`}
          aria-label="Меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? 'links open' : 'links'}>
          <a href="#projects" onClick={close}>Проекты</a>
          <a href="#skills" onClick={close}>Навыки</a>
          <a href="#contact" onClick={close}>Контакты</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="hello">
              <span className="wave">👋</span> Привет, меня зовут
            </p>
            <h1 className="name" aria-label={NAME}>
              {NAME.split('').map((ch, i) => (
                <span key={i} style={{ '--i': i }} aria-hidden="true">{ch}</span>
              ))}
            </h1>
            <p className="role">
              <span>{typed}</span><i className="caret" />
            </p>
            <p className="lead">
              Делаю сайты и веб-приложения, которыми удобно пользоваться: от лендингов
              до платформ с авторизацией, базой данных и игрой в реальном времени.
            </p>
            <div className="actions">
              <a className="btn primary" href="#projects">
                <span>Смотреть проекты</span>
              </a>
              <a className="btn ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                <span>Написать мне</span>
              </a>
            </div>
          </div>
          <Photo />
        </section>


        <section className="stats reveal">
          <Stat value={projects.length} label="готовых проектов" />
          <Stat value={12} suffix="+" label="технологий" />
          <Stat value={100} suffix="%" label="адаптивная вёрстка" />
          <Stat value={24} suffix="/7" label="на связи" />
        </section>

        <section id="projects" className="section">
          <div className="section-head reveal">
            <span className="kicker">/ работы</span>
            <h2>Проекты</h2>
          </div>
          <div className="grid">
            {projects.map((p, i) => (
              <a
                key={p.num}
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className={`card reveal${p.featured ? ' featured' : ''}`}
                style={{ '--d': `${(i % 2) * 0.12}s` }}
              >
                <div className="card-top">
                  <span className="num">{p.num}</span>
                  <span className="type">{p.type}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="tags">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <span className="live">
                  Открыть проект <span className="arrow" aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head reveal">
            <span className="kicker">/ стек</span>
            <h2>Навыки</h2>
          </div>
          <ul className="skills">
            {skills.map((s, i) => (
              <li key={s} className="reveal" style={{ '--d': `${i * 0.05}s` }}>
                {s}
              </li>
            ))}
          </ul>
        </section>


        <section id="contact" className="section contact reveal">
          <span className="kicker">/ контакты</span>
          <h2>Есть идея для проекта?</h2>
          <p>Напишите — отвечу быстро и обсудим задачу.</p>
          <div className="contact-cards">
            <a className="contact-card wa" href={WHATSAPP} target="_blank" rel="noreferrer">
              <WhatsAppIcon />
              <span><small>WhatsApp</small>0706 014 309</span>
            </a>
            <a className="contact-card tg" href={TELEGRAM} target="_blank" rel="noreferrer">
              <TelegramIcon />
              <span><small>Telegram</small>0502 014 309</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        © {YEAR} {NAME} · Сделано с React
      </footer>
    </div>
  )
}
