import { NavLink } from 'react-router-dom'
import Logo from '../Logo/Logo.jsx'
import './Header.css'

export default function Header({ unread = 0 }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className="nav" aria-label="Nawigacja główna">
          <NavLink to="/zwierzeta">Zwierzęta</NavLink>
          <NavLink to="/zbiorki">Zbiórki</NavLink>
          <NavLink to="/dopasowanie">Dopasowanie</NavLink>
          <NavLink to="/spacery">Spacery</NavLink>
          <NavLink to="/moje-konto" className="nav-account">
            Moje konto
            {unread > 0 && <span className="nav-badge">{unread}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
