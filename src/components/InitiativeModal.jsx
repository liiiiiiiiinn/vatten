import { useEffect } from 'react'
import { StatusBadge, TrendBadge, Chip } from './Badges'
import { useApp } from '../context/AppContext'
import { KANDA_PARTNERS } from '../data/constants'

// Detaljvy som visar alla fält för ett initiativ i en modal.
// Innehåller redigeringsknapp när man är inloggad som admin.
export default function InitiativeModal() {
  const {
    valtInitiativ,
    stangDetalj,
    inloggad,
    oppnaRedigera,
    taBort,
  } = useApp()

  // Stäng med Escape-tangenten.
  useEffect(() => {
    if (!valtInitiativ) return
    const hanterare = (e) => {
      if (e.key === 'Escape') stangDetalj()
    }
    window.addEventListener('keydown', hanterare)
    return () => window.removeEventListener('keydown', hanterare)
  }, [valtInitiativ, stangDetalj])

  if (!valtInitiativ) return null

  const i = valtInitiativ
  const partners = i.partners || []

  return (
    <div className="modal-overlay" onClick={stangDetalj}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={i.namn}
      >
        <button
          className="modal__stäng"
          onClick={stangDetalj}
          aria-label="Stäng"
        >
          ×
        </button>

        <div className="modal__topp">
          <TrendBadge trend={i.trend} />
          <StatusBadge status={i.status} />
        </div>

        <h2 className="modal__rubrik">{i.namn}</h2>
        <p className="modal__beskrivning">{i.beskrivning}</p>

        <dl className="detalj-rutnat">
          <div>
            <dt>Typ</dt>
            <dd>{i.typ || '–'}</dd>
          </div>
          <div>
            <dt>Fas</dt>
            <dd>{i.fas || '–'}</dd>
          </div>
          <div>
            <dt>Startår</dt>
            <dd>{i.startår || '–'}</dd>
          </div>
          <div>
            <dt>Kontaktperson</dt>
            <dd>{i.kontaktperson || '–'}</dd>
          </div>
        </dl>

        <div className="detalj-block">
          <h4>Partners</h4>
          {partners.length > 0 ? (
            <div className="detalj-partners">
              {partners.map((p) => {
                const känd = KANDA_PARTNERS[p]
                return känd ? (
                  <a
                    key={p}
                    href={känd.url}
                    target="_blank"
                    rel="noreferrer"
                    className="chip chip--länk"
                    title={känd.namn}
                  >
                    {p}
                  </a>
                ) : (
                  <Chip key={p}>{p}</Chip>
                )
              })}
            </div>
          ) : (
            <p className="detalj-tom">Inga registrerade partners.</p>
          )}
        </div>

        {i.länk && (
          <div className="detalj-block">
            <h4>Länk</h4>
            <a href={i.länk} target="_blank" rel="noreferrer">
              {i.länk}
            </a>
          </div>
        )}

        {i.anteckningar && (
          <div className="detalj-block">
            <h4>Anteckningar</h4>
            <p>{i.anteckningar}</p>
          </div>
        )}

        {inloggad && (
          <div className="modal__admin-knappar">
            <button
              className="knapp knapp--fara"
              onClick={() => {
                if (
                  window.confirm(
                    `Vill du ta bort "${i.namn}"? Detta går inte att ångra.`,
                  )
                ) {
                  taBort(i.id)
                  stangDetalj()
                }
              }}
            >
              Ta bort
            </button>
            <button
              className="knapp knapp--primär"
              onClick={() => {
                stangDetalj()
                oppnaRedigera(i)
              }}
            >
              Redigera
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
