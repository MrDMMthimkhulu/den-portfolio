import { webinarProject as p } from '../data/content.js'
import ReportEmbed from './ReportEmbed.jsx'
import ImpactSummary from './ImpactSummary.jsx'

export default function WebinarProject() {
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

      <ImpactSummary impact={p.impact} />

      <div className="prose">
        {p.intro.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>

      <div className="nums">
        {p.numbers.map((n) => (
          <div key={n.label}>
            <b>{n.value}</b>
            <span>{n.label}</span>
          </div>
        ))}
      </div>

      <ReportEmbed embed={p.embed} />

      <figure>
        <img
          src={p.image.src}
          alt={p.image.alt}
          width={p.image.width}
          height={p.image.height}
          loading="lazy"
        />
        <figcaption>{p.image.caption}</figcaption>
      </figure>

    </section>
  )
}
