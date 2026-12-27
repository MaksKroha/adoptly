import { money } from '../../../data.js'
import './FundraiserProgress.css'

export default function FundraiserProgress({ collected, goal }) {
  const percent = goal > 0 ? Math.round((collected / goal) * 100) : 0
  const exceeded = collected >= goal
  const extra = collected - goal

  return (
    <div className={exceeded ? 'fundraiser-progress fundraiser-progress--exceeded' : 'fundraiser-progress'}>
      <div className="fundraiser-progress-track">
        <div
          className="fundraiser-progress-fill"
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
      <div className="fundraiser-progress-meta">
        <span>
          Zebrano <strong>{money(collected)}</strong>
        </span>
        <span>
          Cel {money(goal)} · <strong>{percent}%</strong>
        </span>
      </div>
      {exceeded && (
        <p className="fundraiser-progress-note">
          Cel przekroczony{extra > 0 ? ` o ${money(extra)}` : ''}! Dziękujemy – nadal możesz wpłacać.
        </p>
      )}
    </div>
  )
}