import './ProgressBar.css'

export default function ProgressBar({ value, max, label }) {
  const percent = Math.min(100, Math.round((value / max) * 100))

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
    >
      <div className="progress-fill" style={{ width: `${percent}%` }} />
    </div>
  )
}
