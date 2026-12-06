import './RadioChip.css'

export default function RadioChip({ label, ...props }) {
  return (
    <label className="radio-chip">
      <input type="radio" {...props} />
      {label}
    </label>
  )
}
