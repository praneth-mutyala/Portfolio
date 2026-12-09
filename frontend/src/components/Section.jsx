import Container from './Container'

// A page section: hairline rule, small label, serif heading (labels the <section>), optional intro.
function Section({ id, label, title, intro, children }) {
  const titleId = `${id}-title`

  return (
    <section id={id} aria-labelledby={titleId}>
      <Container>
        <div className="border-t border-line py-[clamp(5rem,10vw,9rem)]">
          <header className="reveal max-w-3xl">
            <p className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-muted">{label}</p>
            <h2 id={titleId} className="mt-3 text-[clamp(1.75rem,2vw+1rem,2.5rem)]">
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-[60ch] text-muted">{intro}</p>}
          </header>
          {children}
        </div>
      </Container>
    </section>
  )
}

export default Section
