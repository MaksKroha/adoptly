import Card from '../../Card/Card.jsx'
import DetailRow from '../../DetailRow/DetailRow.jsx'
import Tag from '../../Tag/Tag.jsx'
import './SummaryCard.css'

// rows: [['Wiek', '3 lata'], ...]; children go between the rows and the actions (e.g. a Notice)
export default function SummaryCard({ tag, tagTone, title, description, rows = [], children, actions, note }) {
  return (
    <Card className="summary-card">
      {tag && <Tag tone={tagTone}>{tag}</Tag>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {rows.length > 0 && (
        <div>
          {rows.map(([label, value]) => (
            <DetailRow key={label} label={label}>
              {value}
            </DetailRow>
          ))}
        </div>
      )}
      {children}
      {actions && <div className="summary-card-actions">{actions}</div>}
      {note && <p className="summary-card-note">{note}</p>}
    </Card>
  )
}
