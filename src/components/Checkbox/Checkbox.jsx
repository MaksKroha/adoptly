import './Checkbox.css'

export default function Checkbox({ label, hint, ...props }) {
  return (
    <label className="checkbox">
      <input type="checkbox" {...props} />
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
    </label>
  )
}
