import Card from '../Card/Card.jsx'
import Tag from '../Tag/Tag.jsx'
import './MessageCard.css'

// Centered card for empty states (no results, no application) and confirmations (with icon and tag)
export default function MessageCard({ icon, tag, title, children, actions, note }) {
  return (
    <Card className="message-card">
      {icon && (
        <span className="message-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {tag && <Tag>{tag}</Tag>}
      <h2>{title}</h2>
      {children}
      {actions && <div className="message-actions">{actions}</div>}
      {note && <p className="message-note">{note}</p>}
    </Card>
  )
}
