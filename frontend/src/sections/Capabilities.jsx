import Section from '../components/Section'
import { capabilities, platforms } from '../data/capabilities'

function Capabilities() {
  return (
    <Section id="capabilities" label="Capabilities" title="What I work with">
      <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map(({ id, label, items }, i) => (
          <div key={id} className="reveal" style={{ '--reveal-index': Math.min(i, 3) }}>
            <h3 className="font-sans text-sm font-medium tracking-normal text-text">{label}</h3>
            <ul className="mt-4 space-y-2 text-[0.9375rem] text-muted">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <dl className="reveal mt-16 grid gap-6 border-t border-line pt-8 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">Cloud</dt>
          <dd className="mt-2 text-text">{platforms.clouds.join(' · ')}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">Languages</dt>
          <dd className="mt-2 text-text">{platforms.languages.join(' · ')}</dd>
        </div>
      </dl>
    </Section>
  )
}

export default Capabilities
