import { safehaven as p } from '../data/content.js'
import ImpactSummary from './ImpactSummary.jsx'

export default function SafeHavenProject() {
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

      <div className="prose">
        {p.intro.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>

      <ImpactSummary impact={p.impact} />

      <h3>My role</h3>
      <p className="prose">{p.role}</p>

      <h3>What I did</h3>
      <ul className="clean">
        {p.did.map((d, i) => (
          <li key={i}>{d}</li>
        ))}
      </ul>

      <h3>What the platform does</h3>
      <div className="grid3">
        {p.features.map((f) => (
          <div className="panel" key={f.title}>
            <h4>{f.title}</h4>
            <p>{f.text}</p>
          </div>
        ))}
      </div>

      <h3>How it is built</h3>
      <ul className="clean">
        {p.built.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      <p style={{ marginTop: 20 }}>
        <a href={p.link.href} target="_blank" rel="noopener noreferrer">
          {p.link.label}
        </a>
      </p>
    </section>
  )
}
