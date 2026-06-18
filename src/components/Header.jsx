import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo'
import { useApp } from '../context/AppContext'

// Sidhuvud med navigering och – när man är inloggad – en diskret
// admin-ikon uppe till höger.
export default function Header() {
  const { inloggad, loggaUt, oppnaNytt } = useApp()
  const [meny, setMeny] = useState(false)

  const stang = () => setMeny(false)

  return (
    <header className="header">
      <div className="header__inner">
        <NavLink to="/" className="header__brand" onClick={stang}>
          <Logo height={44} />
          <span className="header__titel">Vatteninnovationsportfölj</span>
        </NavLink>

        <button
          className="header__hamburger"
          aria-label="Öppna meny"
          aria-expanded={meny}
          onClick={() => setMeny((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header__nav ${meny ? 'header__nav--öppen' : ''}`}>
          <NavLink to="/" end onClick={stang}>
            Översikt
          </NavLink>
          <NavLink to="/uppdraget" onClick={stang}>
            Uppdraget
          </NavLink>
          <NavLink to="/trender" onClick={stang}>
            Trender
          </NavLink>
          <NavLink to="/portfolj" onClick={stang}>
            Portfölj
          </NavLink>
          <NavLink to="/matris" onClick={stang}>
            Matris
          </NavLink>
          <NavLink to="/vision" onClick={stang}>
            Vision
          </NavLink>
          <NavLink to="/partnerskap" onClick={stang}>
            Partnerskap
          </NavLink>

          {inloggad && (
            <div className="header__admin">
              <button
                className="knapp knapp--liten knapp--primär"
                onClick={() => {
                  stang()
                  oppnaNytt()
                }}
                title="Lägg till nytt initiativ"
              >
                + Nytt
              </button>
              <button
                className="header__admin-ikon"
                title="Inloggad som admin – klicka för att logga ut"
                aria-label="Logga ut"
                onClick={() => {
                  stang()
                  loggaUt()
                }}
              >
                {/* Liten diskret nyckel-ikon som markerar admin-läge */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15 7a4 4 0 1 0-3.9 5h.9l2 2 2-2 2 2 2-2-2-2 .9-.1A4 4 0 0 0 15 7Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
