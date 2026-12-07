import Layout from '../components/Layout.jsx'
import Hero from '../components/Hero.jsx'
import ProjectsGrid from '../components/ProjectsGrid.jsx'
import Skills from '../components/Skills.jsx'
import Certifications from '../components/Certifications.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <Layout>
      <Hero />
      <ProjectsGrid />
      <Skills />
      <Certifications />
      <Contact />
    </Layout>
  )
}
