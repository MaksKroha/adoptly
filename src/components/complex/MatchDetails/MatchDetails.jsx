import './MatchDetails.css'

export default function MatchDetails({ score, matches = [], warnings = [] }) {
  return (
    <div className="match-details">
      <p className="match-score">
        <strong>{score}%</strong> dopasowania
      </p>
      {matches.length > 0 && <MatchList title="Pasuje:" items={matches} icon="✓" />}
      {warnings.length > 0 && <MatchList title="Zwróć uwagę:" items={warnings} icon="!" warning />}
    </div>
  )
}

function MatchList({ title, items, icon, warning }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul className={warning ? 'match-list match-list-warning' : 'match-list'}>
        {items.map((item) => (
          <li key={item}>
            <span aria-hidden="true">{icon}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
