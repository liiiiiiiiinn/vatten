import { useState } from 'react'
import { useApp } from '../context/AppContext'

// Enkel lösenordsskyddad inloggningsruta för admin.
// Lösenordet jämförs mot VITE_ADMIN_PASSWORD (se useAuth).
export default function LoginModal({ onStäng }) {
  const { loggaIn } = useApp()
  const [losenord, setLosenord] = useState('')
  const [fel, setFel] = useState(false)

  const skicka = (e) => {
    e.preventDefault()
    if (loggaIn(losenord)) {
      onStäng()
    } else {
      setFel(true)
    }
  }

  return (
    <div className="modal-overlay" onClick={onStäng}>
      <div
        className="modal modal--smal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Admin-inloggning"
      >
        <button className="modal__stäng" onClick={onStäng} aria-label="Stäng">
          ×
        </button>
        <h2 className="modal__rubrik">Admin-inloggning</h2>
        <p className="modal__ingress">
          Ange lösenord för att hantera portföljens initiativ.
        </p>
        <form onSubmit={skicka} className="form">
          <label className="form__falt">
            <span>Lösenord</span>
            <input
              type="password"
              autoFocus
              value={losenord}
              onChange={(e) => {
                setLosenord(e.target.value)
                setFel(false)
              }}
              placeholder="••••••••"
            />
          </label>
          {fel && (
            <p className="form__fel">Fel lösenord. Försök igen.</p>
          )}
          <div className="form__knappar">
            <button type="button" className="knapp" onClick={onStäng}>
              Avbryt
            </button>
            <button type="submit" className="knapp knapp--primär">
              Logga in
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
