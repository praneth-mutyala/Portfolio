import Section from '../components/Section'
import portrait from '../assets/profile.jpg'
import { profile, education, certifications } from '../data/profile'

const labelClass = 'text-xs font-medium uppercase tracking-[0.08em] text-muted'

function About() {
  return (
    <Section id="about" label="About" title="Background">
      <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="reveal md:col-span-4">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width="640"
            height="800"
            loading="lazy"
            className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover"
          />
        </div>

        <div className="reveal md:col-span-8" style={{ '--reveal-index': 1 }}>
          <p className="max-w-[60ch] text-lg text-text">{profile.about}</p>

          <dl className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <dt className={labelClass}>Education</dt>
              <dd className="mt-3">
                <ul className="space-y-3">
                  {education.map(({ degree, school }) => (
                    <li key={school}>
                      <span className="block text-text">{degree}</span>
                      <span className="block text-sm text-muted">{school}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className={labelClass}>Certifications</dt>
              <dd className="mt-3">
                <ul className="space-y-3">
                  {certifications.map((cert) => (
                    <li key={cert} className="text-text">
                      {cert}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  )
}

export default About
