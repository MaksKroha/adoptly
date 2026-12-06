import './ChoiceButton.css'

// A selectable button: days, time slots, sorting. variant="soft" is the mint one used for amounts
export default function ChoiceButton({ selected = false, variant = 'plain', ...props }) {
  return (
    <button type="button" aria-pressed={selected} className={`choice choice-${variant}`} {...props} />
  )
}
