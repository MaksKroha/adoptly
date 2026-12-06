import Button from '../../Button/Button.jsx'
import Tag from '../../Tag/Tag.jsx'
import './CompareTray.css'

// selected: names of the chosen animals
export default function CompareTray({ selected, max = 2, onClear, onCompare }) {
  return (
    <div className="compare-tray" aria-live="polite">
      <div>
        <strong>
          Porównanie: {selected.length} z {max} zwierząt
        </strong>
        {selected.length > 0 ? (
          <div className="compare-tray-tags">
            {selected.map((name) => (
              <Tag key={name}>{name}</Tag>
            ))}
          </div>
        ) : (
          <p>Zaznacz dwa zwierzęta na kartach poniżej.</p>
        )}
      </div>
      <div className="compare-tray-actions">
        <Button small variant="secondary" onClick={onClear}>
          Wyczyść wybór
        </Button>
        <Button small onClick={onCompare} disabled={selected.length !== max}>
          Porównaj dwa zwierzęta
        </Button>
      </div>
    </div>
  )
}
