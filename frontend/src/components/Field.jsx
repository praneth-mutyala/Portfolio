// One label/value pair inside a <dl>. Missing values (null) render nothing in production;
// in development they show a dashed TODO marker so gaps in the content are easy to spot.

export function Todo({ children }) {
  if (!import.meta.env.DEV) return null
  return (
    <span className="inline-block rounded border border-dashed border-accent/60 px-2 py-0.5 text-xs text-accent">
      TODO: {children}
    </span>
  )
}

function Field({ label, value, todo, className = '' }) {
  if (!value && !import.meta.env.DEV) return null

  return (
    <div className={className}>
      <dt className="pt-0.5 text-xs font-medium uppercase tracking-[0.08em] text-muted">{label}</dt>
      <dd className="max-w-[62ch] text-[0.9375rem] text-text">{value ?? <Todo>{todo}</Todo>}</dd>
    </div>
  )
}

export default Field
