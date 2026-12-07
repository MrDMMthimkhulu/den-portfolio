import { certifications as c } from '../data/content.js'

export default function Certifications() {
  return (
    <section id="certifications">
      <h2>{c.title}</h2>
      <p className="prose">{c.intro}</p>
      <div className="grid3">
        {c.items.map((i) => (
          <div className="panel" key={i.name}>
            <span className="tag">Google Data Analytics</span>
            <h4 style={{ marginTop: 10 }}>{i.name}</h4>
            <p>{i.issuer}</p>
            <p>{i.date}</p>
            <p style={{ marginTop: 10 }}>
              <a href={i.verify} target="_blank" rel="noopener noreferrer">
                Verify on Coursera
              </a>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
