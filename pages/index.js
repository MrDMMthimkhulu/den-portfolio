import Head from 'next/head'
import { profile, nav } from '../data/content.js'
import Hero from '../components/Hero.jsx'
import MapProject from '../components/MapProject.jsx'
import WebinarProject from '../components/WebinarProject.jsx'
import OtherWork from '../components/OtherWork.jsx'
import Skills from '../components/Skills.jsx'
import Certifications from '../components/Certifications.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <>
      <Head>
        <title>Den Mthimkhulu | Data and Business Analyst Portfolio</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Portfolio of Den Mthimkhulu, a Bachelor of Information Science student at the University of Pretoria. RuDASA member map, webinar analytics dashboard and SafeHaven."
        />
        <meta property="og:title" content="Den Mthimkhulu | Portfolio" />
        <meta
          property="og:description"
          content="Data cleaning, dashboards and maps for a real client: the RuDASA member map and webinar analytics."
        />
        <meta property="og:type" content="website" />
      </Head>
      <div className="wrap">
        <header className="top">
          <span className="brand">{profile.name}</span>
          <nav aria-label="Sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
        </header>
        <main>
          <Hero />
          <MapProject />
          <WebinarProject />
          <OtherWork />
          <Skills />
          <Certifications />
          <Contact />
        </main>
        <footer>
          {profile.name} &middot; Bachelor of Information Science, University of Pretoria
        </footer>
      </div>
    </>
  )
}
