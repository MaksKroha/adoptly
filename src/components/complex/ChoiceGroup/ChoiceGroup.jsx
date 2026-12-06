import ChoiceButton from '../../ChoiceButton/ChoiceButton.jsx'
import './ChoiceGroup.css'

// options: [{ value, label, disabled }]; label can be any content, e.g. a day name and a date
export default function ChoiceGroup({ label, hint, required, error, options, value, onChange, columns = 4, variant }) {
  return (
    <fieldset className="choice-group">
      <legend>
        {label}
        {required && <span className="choice-group-required"> *</span>}
      </legend>
      {hint && <p className="choice-group-hint">{hint}</p>}
      <div className="choice-group-options" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {options.map((option) => (
          <ChoiceButton
            key={option.value}
            variant={variant}
            selected={value === option.value}
            disabled={option.disabled}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </ChoiceButton>
        ))}
      </div>
      {error && <p className="choice-group-error">{error}</p>}
    </fieldset>
  )
}
