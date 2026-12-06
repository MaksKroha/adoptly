import Tag from '../../Tag/Tag.jsx'
import './TestPanel.css'

// Moderator-only panel, marked "Tylko do testów"; not part of the real service
export default function TestPanel({ title, children, actions }) {
  return (
    <section className="test-panel">
      <Tag tone="gray">Tylko do testów</Tag>
      <h2>{title}</h2>
      {children}
      {actions && <div className="test-panel-actions">{actions}</div>}
    </section>
  )
}
