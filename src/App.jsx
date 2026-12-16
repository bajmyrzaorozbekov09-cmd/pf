import { useEffect, useState } from 'react'
import './App.css'
import { useCountUp, usePage, usePageMotion, useReveal, useTyping } from './effects'
import Resume from './Resume'
import { languages, projectLinks, skillKeys, t, word } from './i18n'

const WHATSAPP = 'https://wa.me/996706014309'
const TELEGRAM = 'https://t.me/+996502014309'
// Положи своё фото в public/profile.jpg — оно появится само
const PHOTO = '/profile.jpg'
const YEAR = new Date().getFullYear()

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

function Photo({ d }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="photo-zone">
      <div className="photo-glow" />
      <div className="photo-wrap">
        <div className="photo-ring" />
        <div className="photo">
          {failed ? (
            <div className="photo-fallback">{d.initial}</div>
          ) : (
            <img src={PHOTO} alt={`${d.photo}: ${d.name}`} onError={() => setFailed(true)} />
          )}
        </div>
        <span className="status"><i /> {d.status}</span>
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

const saved = (key) => {
  try { return localStorage.getItem(key) } catch { return null }
}
const save = (key, value) => {
  try { localStorage.setItem(key, value) } catch { /* приватный режим */ }
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></g></svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" /></svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState(() => {
    const l = new URLSearchParams(location.search).get('lang') || saved('lang')
    return t[l] ? l : 'ru'
  })
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const d = t[lang]
  const typed = useTyping(d.roles)

  useEffect(() => {
    document.documentElement.lang = lang
    save('lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    save('theme', theme)
  }, [theme])
  const page = usePage()
  usePageMotion(page)
  useReveal(page)

  const navItems = [
    ['home', d.home],
    ['projects', d.nav[0]],
    ['skills', d.nav[1]],
    ['resume', d.resume.title],
    ['contact', d.nav[2]],
  ]
  const title = navItems.find(([key]) => key === page)[1]

  useEffect(() => {
    document.title = page === 'home' ? `${d.name} — ${d.roles[0]}` : `${title} — ${d.name}`
  }, [page, title, d])

  const close = () => setMenuOpen(false)

  return (
    <div className="site ready">
      <div className="progress" />

      <div className="bg" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
      </div>

      <header className="nav">
        <a href="#/" className="logo" onClick={close}>
          <span className="logo-mark">{d.initial}</span> <span className="logo-name">{d.name}</span>
        </a>
        <div className="controls">
          <div className="langs" role="group" aria-label={d.langLabel}>
            {languages.map((l) => (
              <button
                key={l.code}
                className={l.code === lang ? 'active' : ''}
                aria-pressed={l.code === lang}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <button
            className="theme-btn"
            aria-label={theme === 'dark' ? d.themeToLight : d.themeToDark}
            title={theme === 'dark' ? d.themeToLight : d.themeToDark}
            onClick={() => setTheme((v) => (v === 'dark' ? 'light' : 'dark'))}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        <button
          className={`burger${menuOpen ? ' open' : ''}`}
          aria-label={d.menu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span />
        </button>
        </div>
        <nav className={menuOpen ? 'links open' : 'links'}>
          {navItems.map(([key, label]) => (
            <a
              key={key}
              href={key === 'home' ? '#/' : `#/${key}`}
              className={key === page ? 'active' : ''}
              aria-current={key === page ? 'page' : undefined}
              onClick={close}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main key={page} className="page">
        {page === 'home' && (<>
        <section className="hero">
          <div className="hero-text">
            <p className="hello">
              <span className="wave">👋</span> {d.hello}
            </p>
            <h1 className="name" aria-label={d.name} key={d.name}>
              {d.name.split('').map((ch, i) => (
                <span key={i} style={{ '--i': i }} aria-hidden="true">{ch}</span>
              ))}
            </h1>
            <p className="role">
              <span>{typed}</span><i className="caret" />
            </p>
            <p className="lead">
              {d.lead}
            </p>
            <div className="actions">
              <a className="btn primary" href="#/projects">
                <span>{d.seeProjects}</span>
              </a>
              <a className="btn ghost" href="#/resume">
                <span>{d.resume.title}</span>
              </a>
              <a className="btn ghost" href={WHATSAPP} target="_blank" rel="noreferrer">
                <span>{d.writeMe}</span>
              </a>
            </div>
          </div>
          <Photo d={d} />
        </section>


        <section className="stats reveal">
          <Stat value={projectLinks.length} label={d.stats[0]} />
          <Stat value={skillKeys.length} label={d.stats[1]} />
          <Stat value={100} suffix="%" label={d.stats[2]} />
          <Stat value={24} suffix="/7" label={d.stats[3]} />
        </section>
        </>)}

        {page === 'projects' && (
        <section className="section">
          <div className="section-head reveal">
            <span className="kicker">{d.worksKicker}</span>
            <h1>{d.projectsTitle}</h1>
          </div>
          <div className="grid">
            {projectLinks.map((p, i) => (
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
                  <span className="type">{d.projects[i].type}</span>
                </div>
                <h2>{d.projects[i].title}</h2>
                <p>{d.projects[i].text}</p>
                <ul className="tags">
                  {p.tags.map((tag) => <li key={tag}>{word(d, tag)}</li>)}
                </ul>
                <span className="live">
                  {d.open} <span className="arrow" aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>
        )}

        {page === 'skills' && (
        <section className="section">
          <div className="section-head reveal">
            <span className="kicker">{d.stackKicker}</span>
            <h1>{d.skillsTitle}</h1>
          </div>
          <ul className="skills">
            {skillKeys.map((s, i) => (
              <li key={s} className="reveal" style={{ '--d': `${i * 0.05}s` }}>
                {word(d, s)}
              </li>
            ))}
          </ul>
        </section>
        )}

        {page === 'resume' && (
          <Resume
            lang={lang}
            photo={PHOTO}
            photoAlt={`${d.photo}: ${d.name}`}
            kicker={d.resume.kicker}
            whatsapp={WHATSAPP}
            telegram={TELEGRAM}
          />
        )}

        {page === 'contact' && (
        <section className="section contact reveal">
          <span className="kicker">{d.contactKicker}</span>
          <h1>{d.contactTitle}</h1>
          <p>{d.contactText}</p>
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
        )}
      </main>

      <footer className="footer">
        © {YEAR} {d.name} · {d.footer}
      </footer>
    </div>
  )
}
