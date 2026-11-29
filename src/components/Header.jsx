import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <img src="/paw.svg" alt="" width="40" height="40" />
          adoptly.
        </Link>
        <nav className="nav">
          <NavLink to="/zwierzeta">Zwierzęta</NavLink>
          <NavLink to="/zbiorki">Zbiórki</NavLink>
          <NavLink to="/dopasowanie">Dopasowanie</NavLink>
          <NavLink to="/spacery">Spacery</NavLink>
          <NavLink to="/moje-konto">Moje konto</NavLink>
        </nav>
      </div>
    </header>
  )
}
