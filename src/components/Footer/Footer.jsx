import Logo from '../Logo/Logo.jsx'
import './Footer.css'

export default function Footer({ onReset }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Logo small />
          <p>Prototyp komputerowy do testów użyteczności</p>
        </div>
        <div className="footer-actions">
          <span>Dane wyłącznie demonstracyjne</span>
          <button type="button" className="footer-reset" onClick={onReset}>
            Reset dla kolejnego testu
          </button>
        </div>
      </div>
    </footer>
  )
}
