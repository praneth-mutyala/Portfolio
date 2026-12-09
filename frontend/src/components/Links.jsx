// Shared link styles. `external` opens a new tab and says so to screen readers.

function ExternalMarker() {
  return (
    <>
      <span aria-hidden="true">&nbsp;↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  )
}

const externalProps = { target: '_blank', rel: 'noreferrer' }

export function TextLink({ href, external = false, className = '', children }) {
  return (
    <a
      href={href}
      {...(external ? externalProps : {})}
      className={`text-text underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent ${className}`}
    >
      {children}
      {external && <ExternalMarker />}
    </a>
  )
}

const buttonVariants = {
  primary: 'bg-text text-bg hover:bg-accent',
  secondary: 'border border-line text-text hover:border-text',
}

export function ButtonLink({ href, variant = 'primary', external = false, className = '', children }) {
  return (
    <a
      href={href}
      {...(external ? externalProps : {})}
      className={`inline-flex h-11 items-center justify-center rounded px-5 text-sm font-medium transition-colors duration-150 ${buttonVariants[variant]} ${className}`}
    >
      {children}
      {external && <ExternalMarker />}
    </a>
  )
}
