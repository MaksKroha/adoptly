import Tag from '../../Tag/Tag.jsx'
import './NotificationItem.css'

export default function NotificationItem({
  icon,
  category,
  categoryTone,
  variant = 'default',
  date,
  title,
  children,
  unread,
}) {
  const classes = [
    'notification',
    `notification--${variant}`,
    unread ? 'notification-unread' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={classes}>
      <span className="notification-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="notification-body">
        <div className="notification-meta">
          <Tag tone={categoryTone}>{category}</Tag>
          <span>{date}</span>
        </div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
      {unread && <span className="notification-dot" aria-label="Nieprzeczytane" />}
    </article>
  )
}