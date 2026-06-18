import { vision } from '../data/strategi'

// Sida för portföljvisionen "Vattenpositiv stad 2035" med portföljområden,
// styrande princip, mätkriterier och var den passar bäst.
export default function Vision() {
  return (
    <div className="sida innehåll innehållssida">
      <header className="sidhuvud">
        <span className="hero__etikett" style={{ color: 'var(--cyan)' }}>
          Förslag på portföljvision
        </span>
        <h1 className="sidhuvud__rubrik">{vision.rubrik}</h1>
        <p className="sidhuvud__ingress">{vision.fokus}</p>
      </header>

      {/* Styrande princip – lyfts fram */}
      <section className="princip-box">
        <span className="princip-box__etikett">Styrande princip</span>
        <p className="princip-box__text">{vision.princip}</p>
      </section>

      {/* Portföljområden */}
      <section className="block">
        <h2>Portföljområden</h2>
        <p className="prosa">
          Visionen byggs upp av åtta områden – var och en med ett syfte och
          exempel på innovationer.
        </p>
        <div className="vision-rutnat">
          {vision.omraden.map((o, i) => (
            <article key={i} className="vision-kort glas">
              <span className="vision-kort__nr">{i + 1}</span>
              <h3 className="vision-kort__rubrik">{o.omrade}</h3>
              <p className="vision-kort__syfte">{o.syfte}</p>
              <div className="vision-kort__exempel">
                <span>Exempel på innovationer</span>
                <p>{o.exempel}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mätkriterier */}
      <section className="block glas">
        <h2>Kriterier för mätning</h2>
        <ul className="check-lista">
          {vision.matkriterier.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
        <p className="block__notis">{vision.matNotis}</p>
      </section>

      {/* Passar särskilt för */}
      <section className="block">
        <h2>Passar särskilt för</h2>
        <div className="passar-rutnat">
          {vision.passarFor.map((p, i) => (
            <div key={i} className="passar-kort glas">
              {p}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
