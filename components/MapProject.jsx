import { mapProject as p } from '../data/content.js'
import ReportEmbed from './ReportEmbed.jsx'
import ImpactSummary from './ImpactSummary.jsx'

export default function MapProject() {
  return (
    <section id={p.id}>
      <p className="eyebrow">{p.eyebrow}</p>
      <h1>{p.title}</h1>
      <div className="meta">
        {p.tags.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <ImpactSummary impact={p.impact} />

      <div className="prose">
        {p.intro.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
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
