import Field from './Field'

const fieldRow = 'sm:grid sm:grid-cols-[7.5rem_1fr] sm:gap-6'

function RoleEntry({ role }) {
  const { title, company, location, startDate, endDate, summary, highlights, tools } = role

  return (
    <li className="reveal grid gap-6 border-t border-line pt-8 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-3">
        <div className="lg:sticky lg:top-24">
          <h3 className="text-2xl">{company}</h3>
          <p className="mt-1 text-text">{title}</p>
          <p className="mt-3 text-sm tabular-nums text-muted">
            {startDate} – {endDate ?? 'Present'}
          </p>
          <p className="text-sm text-muted">{location}</p>
        </div>
      </div>

      <div className="lg:col-span-9">
        <p className="max-w-[62ch] text-lg text-text">{summary}</p>

        {highlights.length > 0 && (
          <div className="mt-10 space-y-10">
            {highlights.map((h) => (
              <article key={h.title}>
                <h4 className="font-serif text-xl font-medium leading-snug">{h.title}</h4>
                <dl className="mt-4 space-y-4">
                  <Field className={fieldRow} label="Problem" value={h.problem} todo="the problem in your words" />
                  <Field className={fieldRow} label="Contribution" value={h.contribution} todo="what you owned" />
                  <Field className={fieldRow} label="Approach" value={h.approach} todo="how you built it" />
                </dl>
              </article>
            ))}
          </div>
        )}

        <p className="mt-8 text-sm text-muted">
          <span className="sr-only">Tools: </span>
          {tools.join(' · ')}
        </p>
      </div>
    </li>
  )
}

export default RoleEntry
