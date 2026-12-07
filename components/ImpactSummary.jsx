export default function ImpactSummary({ impact }) {
  if (!impact) return null
  return (
    <div className="impact">
      <div className="panel">
        <h4>Problem</h4>
        <p>{impact.problem}</p>
      </div>
      <div className="panel">
        <h4>What I built</h4>
        <p>{impact.solution}</p>
      </div>
      <div className="panel value">
        <h4>Business value</h4>
        <ul>
          {impact.value.map((v, i) => (
            <li key={i}>{v}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
