import Card from '../../Card/Card.jsx'
import Tag from '../../Tag/Tag.jsx'
import './FormCard.css'

// footer: usually a back button and a next button, placed on opposite sides
export default function FormCard({ tag, tagTone, title, subtitle, children, footer }) {
  return (
    <Card className="form-card">
      {tag && <Tag tone={tagTone}>{tag}</Tag>}
      <h2>{title}</h2>
      {subtitle && <p className="form-card-subtitle">{subtitle}</p>}
      <div className="form-card-body">{children}</div>
      {footer && <div className="form-card-footer">{footer}</div>}
    </Card>
  )
}
