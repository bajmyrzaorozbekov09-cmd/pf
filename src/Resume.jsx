import { email, pdf, resume } from './resume-data'

function Entries({ title, items }) {
  return (
    <section className="cv-block">
      <h2>{title}</h2>
      {items.map((item) => (
        <div key={item.title} className="cv-entry">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul>{item.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
    </section>
  )
}

export default function Resume({ lang, photo, photoAlt, kicker, whatsapp, telegram }) {
  const r = resume[lang]
  return (
    <section className="section resume">
      <div className="resume-bar">
        <span className="kicker">{kicker}</span>
        <a className="btn primary" href={pdf} download>{r.download}</a>
      </div>

      <article className="cv">
        <header className="cv-head">
          <img src={photo} width="618" height="618" alt={photoAlt} />
          <div>
            <h1>{r.name}</h1>
            <p>{r.role}</p>
          </div>
        </header>

        <aside className="cv-side">
          <h2>{r.contact}</h2>
          <dl>
            <dt>{r.phone} / WhatsApp</dt>
            <dd><a href={whatsapp} target="_blank" rel="noreferrer">0706 014 309</a></dd>
            <dt>Telegram</dt>
            <dd><a href={telegram} target="_blank" rel="noreferrer">0502 014 309</a></dd>
            <dt>{r.mail}</dt>
            <dd><a href={`mailto:${email}`}>{email}</a></dd>
            <dt>{r.cityLabel}</dt>
            <dd>{r.city}</dd>
          </dl>
          <h2>{r.skillsTitle}</h2>
          <ul>{r.skills.map((s) => <li key={s}>{s}</li>)}</ul>
        </aside>

        <div className="cv-main">
          <section className="cv-block">
            <h2>{r.profileTitle}</h2>
            <p>{r.profile}</p>
          </section>
          <Entries title={r.projectsTitle} items={r.projects} />
          <Entries title={r.educationTitle} items={r.education} />
        </div>
      </article>
    </section>
  )
}
