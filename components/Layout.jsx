import Head from 'next/head'
import Link from 'next/link'
import { profile, nav } from '../data/content.js'

export default function Layout({ title, description, children }) {
  const fullTitle = title ? `${title} | ${profile.name}` : `${profile.name} | Data and Business Analyst Portfolio`
  const desc =
    description ||
    'Portfolio of Den Mthimkhulu, a Bachelor of Information Science student at the University of Pretoria. RuDASA member map, webinar analytics dashboard and SafeHaven.'
  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={desc} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={desc} />
        <meta property="og:type" content="website" />
      </Head>
      <div className="wrap">
        <header className="top">
          <Link href="/" className="brand">
            {profile.name}
          </Link>
          <nav aria-label="Sections">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          {profile.name} &middot; Bachelor of Information Science, University of Pretoria
        </footer>
      </div>
    </>
  )
}
