import ProgressBar from '../../ProgressBar/ProgressBar.jsx'
import './FundraiserProgress.css'

const money = (value) => `${value.toLocaleString('pl-PL')} zł`

export default function FundraiserProgress({ collected, goal }) {
  const percent = Math.round((collected / goal) * 100)

  return (
    <div className="fundraiser-progress">
      <ProgressBar value={collected} max={goal} label="Postęp zbiórki" />
      <div className="fundraiser-progress-labels">
        <span>
          Zebrano <strong>{money(collected)}</strong>
        </span>
        <span>
          Cel {money(goal)} · {percent}%
        </span>
      </div>
    </div>
  )
}
