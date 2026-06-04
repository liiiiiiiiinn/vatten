import { createContext, useContext, useMemo, useState } from 'react'
import { useInitiatives } from '../hooks/useInitiatives'
import { useAuth } from '../hooks/useAuth'

// Global app-kontext som delar portföljdata, autentisering och
// tillstånd för modaler/admin-panel mellan alla vyer.
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const initiativApi = useInitiatives()
  const auth = useAuth()

  // Vilket initiativ som visas i detaljmodalen (null = stängd).
  const [valtInitiativ, setValtInitiativ] = useState(null)

  // Om admin-panelen (formuläret) är öppen, och i så fall vilket
  // initiativ som redigeras (null = nytt initiativ).
  const [adminVy, setAdminVy] = useState(null) // null | { redigerar: initiativ|null }

  const oppnaDetalj = (initiativ) => setValtInitiativ(initiativ)
  const stangDetalj = () => setValtInitiativ(null)

  const oppnaNytt = () => setAdminVy({ redigerar: null })
  const oppnaRedigera = (initiativ) => setAdminVy({ redigerar: initiativ })
  const stangAdmin = () => setAdminVy(null)

  const varde = useMemo(
    () => ({
      ...initiativApi,
      ...auth,
      valtInitiativ,
      oppnaDetalj,
      stangDetalj,
      adminVy,
      oppnaNytt,
      oppnaRedigera,
      stangAdmin,
    }),
    [initiativApi, auth, valtInitiativ, adminVy],
  )

  return <AppContext.Provider value={varde}>{children}</AppContext.Provider>
}

// Bekvämlighetshook för att läsa app-kontexten.
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp måste användas inom en AppProvider')
  }
  return ctx
}
