import { useCallback, useEffect, useState } from 'react'
import { initialData } from '../data/initialData'

// Nyckel i localStorage där portföljdatan lagras.
const STORAGE_KEY = 'vatten_initiativ'

// Läser initiativ från localStorage. Om inget finns (första besöket)
// förfylls lagringen med exempeldatan.
function laddaFranLagring() {
  try {
    const sparat = localStorage.getItem(STORAGE_KEY)
    if (sparat) {
      const data = JSON.parse(sparat)
      if (Array.isArray(data)) return data
    }
  } catch (err) {
    // Om datan är korrupt loggar vi och faller tillbaka till exempeldatan.
    console.warn('Kunde inte läsa portföljdata från localStorage:', err)
  }
  // Första besöket: skriv ner exempeldatan och returnera den.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData))
  return initialData
}

// Genererar ett enkelt unikt id baserat på namn + tidsstämpel.
function skapaId(namn = '') {
  const bas = namn
    .toLowerCase()
    .replace(/[åä]/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40)
  return `${bas || 'initiativ'}-${Date.now().toString(36)}`
}

// Hook som hanterar all CRUD mot localStorage.
// Returnerar listan med initiativ samt funktioner för att ändra den.
export function useInitiatives() {
  const [initiativ, setInitiativ] = useState(() => laddaFranLagring())

  // Spara till localStorage varje gång listan ändras.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initiativ))
    } catch (err) {
      console.error('Kunde inte spara portföljdata:', err)
    }
  }, [initiativ])

  // Lägg till ett nytt initiativ.
  const laggTill = useCallback((data) => {
    const nytt = { ...data, id: skapaId(data.namn) }
    setInitiativ((prev) => [nytt, ...prev])
    return nytt
  }, [])

  // Uppdatera ett befintligt initiativ utifrån id.
  const uppdatera = useCallback((id, data) => {
    setInitiativ((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...data, id } : i)),
    )
  }, [])

  // Ta bort ett initiativ utifrån id.
  const taBort = useCallback((id) => {
    setInitiativ((prev) => prev.filter((i) => i.id !== id))
  }, [])

  // Ersätt hela datasetet (används vid JSON-import).
  const ersattAlla = useCallback((data) => {
    if (Array.isArray(data)) {
      setInitiativ(data)
      return true
    }
    return false
  }, [])

  // Återställ till exempeldatan.
  const aterstall = useCallback(() => {
    setInitiativ(initialData)
  }, [])

  return {
    initiativ,
    laggTill,
    uppdatera,
    taBort,
    ersattAlla,
    aterstall,
  }
}
