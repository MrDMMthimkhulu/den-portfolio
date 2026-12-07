import { profile } from '../data/content.js'

export default function Hero() {
  return (
    <div className="hero">
      <p className="eyebrow">{profile.eyebrow}</p>
      <h1>{profile.headline}</h1>
      <p className="lede">{profile.intro}</p>
      <ul className="facts">
        {profile.facts.map((f, i) => (
          <li key={i}>
            {f.bold && <b>{f.bold}</b>} {f.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
