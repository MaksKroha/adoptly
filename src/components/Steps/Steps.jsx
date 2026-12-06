import './Steps.css'

// steps: ['O Tobie', ...] or [{ label, note }]
// variant: tabs (survey, matching) | timeline (application) | cards (walks)
// rejected: the current step failed and the later ones are crossed out
export default function Steps({ steps, current, variant = 'tabs', rejected = false }) {
  return (
    <ol className={`steps steps-${variant}`}>
      {steps.map((step, i) => {
        const { label, note } = typeof step === 'string' ? { label: step } : step
        const state = getState(i, current, rejected)

        return (
          <li key={label} className={state} aria-current={i === current ? 'step' : undefined}>
            <span className="steps-marker" aria-hidden="true">
              {getMarker(state, i, variant)}
            </span>
            <span className="steps-text">
              <strong>{label}</strong>
              {note && <small>{note}</small>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function getState(i, current, rejected) {
  if (i < current) return 'done'
  if (i === current) return rejected ? 'rejected' : 'current'
  return rejected ? 'skipped' : 'todo'
}

function getMarker(state, i, variant) {
  if (variant === 'tabs') return String(i + 1).padStart(2, '0')
  if (state === 'done') return '✓'
  if (state === 'rejected') return '✕'
  return i + 1
}
