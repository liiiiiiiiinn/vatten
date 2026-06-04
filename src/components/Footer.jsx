import { useState } from 'react'
import { useApp } from '../context/AppContext'
import LoginModal from './LoginModal'

// Sidfot med en diskret admin-länk. När man inte är inloggad öppnar
// länken inloggningsrutan; när man är inloggad visas admin-status.
export default function Footer() {
  const { inloggad } = useApp()
  const [visaLogin, setVisaLogin] = useState(false)

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__text">
          Vatteninnovationsportfölj · Helsingborgs stad ·{' '}
          <span className="footer__vision">Vattenpositiv stad 2035</span>
        </p>
        <div className="footer__rad">
          <span className="footer__copyright">
            © {new Date().getFullYear()} Helsingborgs stad
          </span>
          {inloggad ? (
            <span className="footer__admin-status">● Inloggad som admin</span>
          ) : (
            <button
              className="footer__admin-länk"
              onClick={() => setVisaLogin(true)}
            >
              Admin
            </button>
          )}
        </div>
      </div>

      {visaLogin && <LoginModal onStäng={() => setVisaLogin(false)} />}
    </footer>
  )
}
