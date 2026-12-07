import Link from 'next/link'
import { projects, otherWork } from '../data/content.js'

export default function ProjectsGrid() {
  return (
    <section id="projects">
      <p className="eyebrow">Selected work</p>
      <h2>Projects</h2>
      <p className="prose" style={{ color: 'var(--muted)' }}>
        Click a project to see the problem, what I built and the business value.
      </p>
      <div className="cards">
        {projects.map((p) => (
          <Link href={`/projects/${p.slug}`} className="card" key={p.slug}>
            <span className="card-role">{p.role}</span>
            <h3>{p.title}</h3>
            <p className="card-client">{p.client}</p>
            <p>{p.summary}</p>
            <p className="card-value">
              <b>Value:</b> {p.value}
            </p>
            <div className="meta">
              {p.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <span className="card-link">View project &rarr;</span>
          </Link>
        ))}
      </div>

      <h3 style={{ marginTop: 36 }}>Smaller coursework projects</h3>
      <div className="grid3">
        {otherWork.map((w) => (
          <div className="panel" key={w.title}>
            <h4>{w.title}</h4>
            <p>{w.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
