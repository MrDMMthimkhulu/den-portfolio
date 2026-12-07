import { otherWork } from '../data/content.js'

export default function OtherWork() {
  return (
    <section id="more">
      <p className="eyebrow">Also this year</p>
      <h2>Other work</h2>
      <div className="grid3">
        {otherWork.map((w) => (
          <div className="panel" key={w.title}>
            <h4>{w.title}</h4>
            <p>{w.text}</p>
            {w.link && (
              <p style={{ marginTop: 10 }}>
                <a href={w.link.href} target="_blank" rel="noopener noreferrer">
                  {w.link.label}
                </a>
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
