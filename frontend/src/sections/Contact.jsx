import { useEffect, useState } from 'react'
import Section from '../components/Section'
import { TextLink } from '../components/Links'
import { profile, socials } from '../data/profile'

const contactLinks = [
  ...socials.filter(({ id }) => id === 'linkedin' || id === 'github'),
  { id: 'resume', label: 'Résumé', href: profile.resumeUrl },
]

function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the mailto link still works.
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-11 items-center rounded border border-line px-4 text-sm text-text transition-colors duration-150 hover:border-text"
      >
        Copy email
      </button>
      <span role="status" className="text-sm text-muted">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}

function Contact() {
  return (
    <Section
      id="contact"
      label="Contact"
      title="Hiring for a GenAI or AI engineering role?"
      intro="Email is the quickest way to reach me."
    >
      <div className="reveal mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
        <a
          href={`mailto:${profile.email}`}
          className="w-fit font-serif text-[clamp(1.5rem,3vw+0.5rem,2.5rem)] leading-tight text-text underline decoration-line decoration-1 underline-offset-[6px] transition-colors duration-200 [overflow-wrap:anywhere] hover:decoration-accent"
        >
          {profile.email}
        </a>
        <CopyEmailButton email={profile.email} />
      </div>

      <ul className="reveal mt-10 flex flex-wrap gap-x-8 gap-y-3" style={{ '--reveal-index': 1 }}>
        {contactLinks.map(({ id, label, href }) => (
          <li key={id}>
            <TextLink href={href} external>
              {label}
            </TextLink>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-muted">Based in {profile.location}</p>
    </Section>
  )
}

export default Contact
