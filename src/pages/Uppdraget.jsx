import { Link } from 'react-router-dom'
import {
  uppdraget,
  varfor,
  BRANNPUNKTER,
  rekommendationer,
} from '../data/strategi'

// Sida som beskriver uppdraget bakom portföljen, varför den behövs och
// rekommendationer framåt.
export default function Uppdraget() {
  return (
    <div className="sida innehåll innehållssida">
      <header className="sidhuvud">
        <h1 className="sidhuvud__rubrik">Uppdraget</h1>
        <p className="sidhuvud__ingress">{uppdraget.ingress}</p>
      </header>

      {/* Syfte och uppdragets delar */}
      <section className="block glas">
        <h2>Syfte</h2>
        <p className="prosa">{uppdraget.syfte}</p>
        <h3>Uppdraget omfattar</h3>
        <ol className="numrerad-lista">
          {uppdraget.delar.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ol>
      </section>

      {/* Varför en portfölj? */}
      <section className="block">
        <h2>Varför en vatteninnovationsportfölj?</h2>
        <p className="block__underrubrik">Trendspaning 2026–2035</p>
        {varfor.stycken.map((s, i) => (
          <p key={i} className="prosa">
            {s}
          </p>
        ))}

        <h3>Kopplade brännpunkter</h3>
        <p className="prosa">
          Portföljen kopplar främst till fem av stadens femton brännpunkter i
          trend- och omvärldsanalysen:
        </p>
        <div className="brannpunkt-rad">
          {Object.entries(BRANNPUNKTER).map(([nr, namn]) => (
            <span key={nr} className="brannpunkt">
              <span className="brannpunkt__nr">{nr}</span>
              {namn}
            </span>
          ))}
        </div>
      </section>

      {/* Rekommendationer */}
      <section className="block glas">
        <h2>Rekommendationer framåt</h2>
        <div className="rekommendation-lista">
          {rekommendationer.map((r, i) => (
            <div key={i} className="rekommendation">
              <span className="rekommendation__nr">{i + 1}</span>
              <div>
                <h4>{r.rubrik}</h4>
                <p className="prosa">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="sida-cta">
        <Link to="/trender" className="knapp knapp--primär">
          Läs trendspaningen i detalj →
        </Link>
        <Link to="/vision" className="knapp">
          Se portföljvisionen
        </Link>
      </div>
    </div>
  )
}
