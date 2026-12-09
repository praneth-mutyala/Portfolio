import { profile, socials } from '../data/profile'
import Container from './Container'

const footerSocials = socials.filter(({ id }) => id !== 'instagram')

function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6">
          {footerSocials.map(({ id, label, href }) => (
            <li key={id}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-block py-2 transition-colors hover:text-text"
              >
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="inline-block py-2 transition-colors hover:text-text">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  )
}

export default Footer
