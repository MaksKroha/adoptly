import { Link } from 'react-router-dom'
import './Button.css'

// variant: primary | secondary | peach; with "to" it renders a link
export default function Button({ to, variant = 'primary', small, full, className, ...props }) {
  const classes = ['btn', `btn-${variant}`, small && 'btn-small', full && 'btn-full', className]
    .filter(Boolean)
    .join(' ')

  if (to) return <Link to={to} className={classes} {...props} />
  return <button type="button" className={classes} {...props} />
}
