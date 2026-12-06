import { Link } from 'react-router-dom'
import './Logo.css'

export default function Logo({ small }) {
  return (
    <Link to="/" className={small ? 'logo logo-small' : 'logo'}>
      <span className="logo-icon">
        <img src="/paw.svg" alt="" />
      </span>
      adoptly.
    </Link>
  )
}
