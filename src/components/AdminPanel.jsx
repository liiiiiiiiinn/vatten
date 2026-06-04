import { useRef, useState } from 'react'
import { useApp } from '../context/AppContext'

// Diskret admin-verktygslåda som visas när man är inloggad.
// Innehåller export/import av JSON samt återställning till exempeldata.
// Ligger fast i nedre högra hörnet och kan fällas in/ut.
export default function AdminPanel() {
  const { inloggad, initiativ, ersattAlla, aterstall, oppnaNytt } = useApp()
  const [öppen, setÖppen] = useState(false)
  const [meddelande, setMeddelande] = useState('')
  const filInput = useRef(null)

  if (!inloggad) return null

  // Exportera all portföljdata som en nedladdningsbar JSON-fil.
  const exportera = () => {
    const data = JSON.stringify(initiativ, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    const datum = new Date().toISOString().slice(0, 10)
    a.download = `vatteninnovationsportfolj-${datum}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMeddelande('Data exporterad.')
  }

  // Importera JSON-fil och ersätt befintlig data.
  const importera = (e) => {
    const fil = e.target.files?.[0]
    if (!fil) return
    const läsare = new FileReader()
    läsare.onload = () => {
      try {
        const data = JSON.parse(läsare.result)
        if (ersattAlla(data)) {
          setMeddelande(`Importerade ${data.length} initiativ.`)
        } else {
          setMeddelande('Filen innehöll inte en giltig lista.')
        }
      } catch {
        setMeddelande('Kunde inte läsa filen – ogiltig JSON.')
      }
    }
    läsare.readAsText(fil)
    // Nollställ så att samma fil kan väljas igen.
    e.target.value = ''
  }

  return (
    <div className={`admin-panel ${öppen ? 'admin-panel--öppen' : ''}`}>
      {öppen && (
        <div className="admin-panel__innehåll">
          <h3 className="admin-panel__rubrik">Admin-verktyg</h3>
          <button
            className="knapp knapp--primär knapp--block"
            onClick={oppnaNytt}
          >
            + Nytt initiativ
          </button>
          <button className="knapp knapp--block" onClick={exportera}>
            Exportera JSON
          </button>
          <button
            className="knapp knapp--block"
            onClick={() => filInput.current?.click()}
          >
            Importera JSON
          </button>
          <input
            ref={filInput}
            type="file"
            accept="application/json,.json"
            onChange={importera}
            hidden
          />
          <button
            className="knapp knapp--block knapp--fara"
            onClick={() => {
              if (
                window.confirm(
                  'Återställ all data till exempeldatan? Dina ändringar försvinner.',
                )
              ) {
                aterstall()
                setMeddelande('Data återställd till exempeldata.')
              }
            }}
          >
            Återställ exempeldata
          </button>
          {meddelande && (
            <p className="admin-panel__meddelande">{meddelande}</p>
          )}
        </div>
      )}

      <button
        className="admin-panel__knapp"
        onClick={() => {
          setÖppen((v) => !v)
          setMeddelande('')
        }}
        title="Admin-verktyg"
        aria-label="Visa admin-verktyg"
      >
        {öppen ? '×' : '⚙'}
      </button>
    </div>
  )
}
