export default function ReportEmbed({ embed }) {
  if (!embed) return null
  return (
    <figure className="embed">
      <div className="embed-frame">
        <iframe
          src={embed.src}
          title={embed.title}
          loading="lazy"
          allowFullScreen
          sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups"
        />
      </div>
      <figcaption>
        {embed.caption}{' '}
        <a href={embed.link} target="_blank" rel="noopener noreferrer">
          Open the full report
        </a>
      </figcaption>
    </figure>
  )
}
