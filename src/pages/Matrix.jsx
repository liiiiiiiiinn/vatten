import { useApp } from '../context/AppContext'
import { TRENDER, FASER, TREND_FARGER, TREND_KORT } from '../data/constants'

// Matris-/bubbelvy: Trend (y-axel) × Fas (x-axel). Varje bubbla
// representerar ett initiativ och kan klickas för att öppna detaljvyn.
export default function Matrix() {
  const { initiativ, oppnaDetalj } = useApp()

  // Hämtar initiativ för en given cell (trend + fas).
  const cell = (trend, fas) =>
    initiativ.filter((i) => i.trend === trend && i.fas === fas)

  return (
    <div className="sida innehåll">
      <header className="sidhuvud">
        <h1 className="sidhuvud__rubrik">Matris</h1>
        <p className="sidhuvud__ingress">
          Initiativen fördelade på trend (rader) och fas (kolumner). Klicka
          på en bubbla för detaljer.
        </p>
      </header>

      <div className="matris-omslag glas">
        <div
          className="matris"
          style={{ '--antal-faser': FASER.length }}
        >
          {/* Hörnruta */}
          <div className="matris__hörn" />
          {/* Kolumnrubriker = faser */}
          {FASER.map((fas) => (
            <div key={fas} className="matris__kolrubrik">
              {fas}
            </div>
          ))}

          {/* En rad per trend */}
          {TRENDER.map((trend) => (
            <Rad
              key={trend}
              trend={trend}
              cell={cell}
              oppnaDetalj={oppnaDetalj}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// En rad i matrisen för en specifik trend.
function Rad({ trend, cell, oppnaDetalj }) {
  return (
    <>
      <div
        className="matris__radrubrik"
        style={{ '--trend-farg': TREND_FARGER[trend] }}
      >
        {TREND_KORT[trend]}
      </div>
      {FASER.map((fas) => {
        const poster = cell(trend, fas)
        return (
          <div key={fas} className="matris__cell">
            {poster.map((i) => (
              <button
                key={i.id}
                className="matris__bubbla"
                style={{ background: TREND_FARGER[trend] }}
                onClick={() => oppnaDetalj(i)}
                title={i.namn}
              >
                <span className="matris__bubbla-text">{i.namn}</span>
              </button>
            ))}
          </div>
        )
      })}
    </>
  )
}
