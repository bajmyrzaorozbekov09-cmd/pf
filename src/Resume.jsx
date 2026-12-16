import { projectLinks, skillKeys, word } from './i18n'

export default function Resume({ d, whatsapp, telegram }) {
  const r = d.resume
  return (
    <section className="section resume">
      <div className="resume-bar">
        <span className="kicker">{r.kicker}</span>
        <button className="btn primary" onClick={() => window.print()}>{r.save}</button>
      </div>

      <article className="sheet">
        <aside className="sheet-side">
          <img src="/resume-photo.jpg" width="526" height="744" alt={`${d.photo}: ${d.name}`} />

          <h2>{d.nav[2]}</h2>
          <ul className="sheet-contacts">
            <li><small>WhatsApp</small><a href={whatsapp} target="_blank" rel="noreferrer">+996 706 014 309</a></li>
            <li><small>Telegram</small><a href={telegram} target="_blank" rel="noreferrer">+996 502 014 309</a></li>
          </ul>

          <h2>{d.skillsTitle}</h2>
          <ul className="sheet-skills">
            {skillKeys.map((s) => <li key={s}>{word(d, s)}</li>)}
          </ul>
        </aside>

        <div className="sheet-main">
          <h1>{d.name}</h1>
          <p className="sheet-role">{d.roles[0]} · React</p>

          <h2>{r.about}</h2>
          <p>{d.lead}</p>

          <h2>{d.projectsTitle}</h2>
          <ol className="sheet-projects">
            {projectLinks.map((p, i) => (
              <li key={p.num}>
                <h3><a href={p.link} target="_blank" rel="noreferrer">{d.projects[i].title}</a></h3>
                <p className="sheet-type">{d.projects[i].type}</p>
                <p>{d.projects[i].text}</p>
                <p className="sheet-stack">{p.tags.map((tag) => word(d, tag)).join(' · ')}</p>
              </li>
            ))}
          </ol>
        </div>
      </article>
    </section>
  )
}
