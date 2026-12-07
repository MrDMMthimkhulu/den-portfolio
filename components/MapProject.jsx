import { mapProject as p } from '../data/content.js'
import ReportEmbed from './ReportEmbed.jsx'

export default function MapProject() {
  return (
    <section id={p.id}>
      <p className="eyebrow">{p.eyebrow}</p>
      <h2>{p.title}</h2>
      <div className="meta">
        {p.tags.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div className="prose">
        {p.intro.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>

      <div className="before-after">
        <div className="panel">
          <h4>The problem</h4>
          <p>{p.problem}</p>
        </div>
        <div className="panel">
          <h4>The fix</h4>
          <p>{p.fix}</p>
        </div>
      </div>

      <ReportEmbed embed={p.embed} />

      <h3>How the data flows</h3>
      <div className="pipeline" role="list">
        {p.pipeline.map((s) => (
          <div className="step" role="listitem" key={s.title}>
            <small>{s.label}</small>
            <b>{s.title}</b>
            <span>{s.text}</span>
          </div>
        ))}
      </div>

      <h3>What I did</h3>
      <ul className="clean">
        {p.did.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      <blockquote>
        <p>{p.quote.text}</p>
        <cite>{p.quote.by}</cite>
      </blockquote>
    </section>
  )
}
