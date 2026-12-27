import Logo from '../Logo/Logo.jsx'
import './Footer.css'

export default function Footer({ onReset }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Logo small />
          <p>Łączymy zwierzęta z nowymi, kochającymi domami.</p>
        </div>
        <div className="footer-actions">
          <span>© {new Date().getFullYear()} Adoptly</span>
          {onReset && (
            <button type="button" className="footer-reset" onClick={onReset}>
              Wyczyść zapisane dane
            </button>
          )}
        </div>
      </div>
    </footer>
  )
}