import { useApp } from '../context/AppContext'
import { trendDetaljer, BRANNPUNKTER } from '../data/strategi'
import { TRENDER, TREND_FARGER } from '../data/constants'

// Fördjupningssida för de tre trenderna 2026–2035.
// Visar global/svensk trend, betydelse, innovationsspår, kopplade
// brännpunkter samt de projekt som hör till respektive trend.
export default function Trends() {
  const { initiativ, oppnaDetalj } = useApp()

  return (
    <div className="sida innehåll innehållssida">
      <header className="sidhuvud">
        <h1 className="sidhuvud__rubrik">Trender 2026–2035</h1>
        <p className="sidhuvud__ingress">
          Helsingborg är duktigt på ett par innovationsområden som ligger i
          linje med de tydligaste trenderna fram mot 2035.
        </p>
      </header>

      {TRENDER.map((trend) => {
        const detalj = trendDetaljer[trend]
        if (!detalj) return null
        const farg = TREND_FARGER[trend]
        const projekt = initiativ.filter((i) => i.trend === trend)

        return (
          <section
            key={trend}
            className="trend-detalj glas"
            style={{ '--trend-farg': farg }}
          >
            <div className="trend-detalj__rand" />
            <h2 className="trend-detalj__rubrik">{trend}</h2>
            <p className="trend-detalj__ingress">{detalj.ingress}</p>

            {/* Global/svensk trend, betydelse */}
            <div className="trend-detalj__block">
              {detalj.block.map((b, i) => (
                <div key={i} className="faktablock">
                  <h3>{b.rubrik}</h3>
                  <p className="prosa">{b.text}</p>
                </div>
              ))}
            </div>

            {/* Innovations- och utvecklingsspår */}
            <h3>Viktiga innovations- och utvecklingsspår</h3>
            <ul className="check-lista">
              {detalj.spar.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>

            {/* Eventuell fördjupning (t.ex. RecoLab) */}
            {detalj.fordjupning && (
              <div className="fordjupning">
                <h3>{detalj.fordjupning.rubrik}</h3>
                <p className="prosa">{detalj.fordjupning.text}</p>
                <ul className="check-lista">
                  {detalj.fordjupning.punkter.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Kopplade brännpunkter */}
            <h3>Kopplade brännpunkter</h3>
            <div className="brannpunkt-rad">
              {detalj.brannpunkter.map((nr) => (
                <span key={nr} className="brannpunkt">
                  <span className="brannpunkt__nr">{nr}</span>
                  {BRANNPUNKTER[nr]}
                </span>
              ))}
            </div>

            {/* Projekt inom trenden */}
            {projekt.length > 0 && (
              <>
                <h3>Projekt och initiativ inom trenden</h3>
                <div className="trend-projekt">
                  {projekt.map((p) => (
                    <button
                      key={p.id}
                      className="chip chip--länk"
                      onClick={() => oppnaDetalj(p)}
                    >
                      {p.namn}
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>
        )
      })}
    </div>
  )
}
