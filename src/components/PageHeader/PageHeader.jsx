import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import './PageHeader.css'

// crumbs: [{ label, to }], "Strona główna" is added first; the last crumb has no "to"
export default function PageHeader({ title, description, crumbs = [{ label: title }] }) {
  return (
    <div className="page-header">
      <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
        <Link to="/">Strona główna</Link>
        {crumbs.map(({ label, to }) => (
          <Fragment key={label}>
            <span aria-hidden="true">›</span>
            {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
          </Fragment>
        ))}
      </nav>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  )
}
