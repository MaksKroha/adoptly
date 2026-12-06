import { useId } from 'react'
import './FormField.css'

// options: [{ value, label }] renders a select, multiline renders a textarea, otherwise an input
export default function FormField({ label, hint, error, required, options, multiline, ...props }) {
  const id = useId()
  const Control = options ? 'select' : multiline ? 'textarea' : 'input'

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && <span className="field-required"> *</span>}
      </label>
      <Control id={id} aria-required={required} aria-invalid={Boolean(error)} {...props}>
        {options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Control>
      {hint && <p className="field-hint">{hint}</p>}
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}
