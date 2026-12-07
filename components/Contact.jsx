import { useRef, useState } from 'react'
import { profile, contactNote } from '../data/content.js'

export default function Contact() {
  const mailRef = useRef(null)
  const [copied, setCopied] = useState(false)

  function selectMail() {
    const range = document.createRange()
    range.selectNodeContents(mailRef.current)
    const sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      selectMail()
    }
  }

  return (
    <section id="contact">
      <h2>Contact</h2>
      <p className="prose">{contactNote}</p>
      <ul className="contact-list">
        <li>
          <span>Email</span>
          <code ref={mailRef}>{profile.email}</code>
          <button className="copy" type="button" onClick={copy}>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </li>
        <li>
          <span>LinkedIn</span>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            {profile.linkedinLabel}
          </a>
        </li>
        <li>
          <span>Location</span>
          {profile.location}
        </li>
      </ul>
    </section>
  )
}
