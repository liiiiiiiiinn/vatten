import { useCallback, useEffect, useState } from 'react'

// Nyckel i localStorage för admin-sessionen.
const SESSION_KEY = 'vatten_admin_session'

// Lösenordet hämtas från miljövariabel (.env). Faller tillbaka till
// standardvärdet om ingen .env finns – praktiskt för MVP och demo.
const ADMIN_LOSENORD =
  import.meta.env.VITE_ADMIN_PASSWORD || 'vatten2035'

// Enkel autentiseringshook. Ingen backend – sessionen sparas i localStorage.
export function useAuth() {
  const [inloggad, setInloggad] = useState(
    () => localStorage.getItem(SESSION_KEY) === 'true',
  )

  // Håll flera flikar i synk via storage-eventet.
  useEffect(() => {
    const hanterare = () => {
      setInloggad(localStorage.getItem(SESSION_KEY) === 'true')
    }
    window.addEventListener('storage', hanterare)
    return () => window.removeEventListener('storage', hanterare)
  }, [])

  // Försök logga in med angivet lösenord. Returnerar true vid lyckad inloggning.
  const loggaIn = useCallback((losenord) => {
    if (losenord === ADMIN_LOSENORD) {
      localStorage.setItem(SESSION_KEY, 'true')
      setInloggad(true)
      return true
    }
    return false
  }, [])

  // Logga ut och rensa sessionen.
  const loggaUt = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setInloggad(false)
  }, [])

  return { inloggad, loggaIn, loggaUt }
}
