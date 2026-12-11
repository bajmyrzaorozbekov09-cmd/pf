import { useEffect, useState } from 'react'
import './App.css'

const WHATSAPP = 'https://wa.me/996706014309'
const TELEGRAM = 'https://t.me/+996502014309'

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

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('shown')),
      { threshold: 0.12 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <div className="page">
      <header className="nav">
        <a href="#top" className="logo" onClick={close}>Б<span>.</span></a>
        <button
          className="burger"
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
          <p className="eyebrow">Frontend-разработчик · React</p>
          <h1>
            Привет, я <em>Баймырза</em>.<br />
            Делаю сайты и веб-приложения, которыми удобно пользоваться.
          </h1>
          <p className="lead">
            От лендингов до полноценных платформ с авторизацией, базой данных и игрой в реальном времени.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">Смотреть проекты</a>
            <a className="btn" href={WHATSAPP} target="_blank" rel="noreferrer">Написать мне</a>
          </div>
          <dl className="stats">
            <div><dt>{projects.length}</dt><dd>проектов</dd></div>
            <div><dt>React</dt><dd>основной стек</dd></div>
            <div><dt>Firebase</dt><dd>и Supabase</dd></div>
          </dl>
        </section>

        <section id="projects" className="section">
          <div className="section-head reveal">
            <h2>Проекты</h2>
            <p>Что я уже сделал</p>
          </div>
          <div className="grid">
            {projects.map((p) => (
              <a
                key={p.num}
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className={`card reveal${p.featured ? ' featured' : ''}`}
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
                  Открыть проект <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head reveal">
            <h2>Навыки</h2>
            <p>С чем работаю</p>
          </div>
          <ul className="skills reveal">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <section id="contact" className="section contact reveal">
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

      <footer className="footer">© {new Date().getFullYear()} Баймырза</footer>
    </div>
  )
}
