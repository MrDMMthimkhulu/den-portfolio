import Link from 'next/link'
import Layout from '../../components/Layout.jsx'
import MapProject from '../../components/MapProject.jsx'
import WebinarProject from '../../components/WebinarProject.jsx'
import SafeHavenProject from '../../components/SafeHavenProject.jsx'
import { projects } from '../../data/content.js'

const views = {
  'rudasa-member-map': MapProject,
  'webinar-analytics-dashboard': WebinarProject,
  safehaven: SafeHavenProject,
}

export function getStaticPaths() {
  return {
    paths: projects.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export function getStaticProps({ params }) {
  return { props: { slug: params.slug } }
}

export default function ProjectPage({ slug }) {
  const project = projects.find((p) => p.slug === slug)
  const View = views[slug]
  const others = projects.filter((p) => p.slug !== slug)
  return (
    <Layout title={project.title} description={project.summary}>
      <div className="project-page">
        <p style={{ margin: '24px 0 0' }}>
          <Link href="/#projects">&larr; All projects</Link>
        </p>
        <View />
        <section className="more-projects">
          <h2>More projects</h2>
          <div className="cards">
            {others.map((p) => (
              <Link href={`/projects/${p.slug}`} className="card" key={p.slug}>
                <span className="card-role">{p.role}</span>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <span className="card-link">View project &rarr;</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  )
}
