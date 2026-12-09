import Section from '../components/Section'
import RoleEntry from '../components/RoleEntry'
import { experience } from '../data/experience'

function Work() {
  return (
    <Section id="work" label="Experience" title="Selected work">
      <ol className="mt-16 space-y-16 md:space-y-20">
        {experience.map((role) => (
          <RoleEntry key={`${role.company}-${role.title}`} role={role} />
        ))}
      </ol>
    </Section>
  )
}

export default Work
