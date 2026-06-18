import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { KANDA_PARTNERS } from '../data/constants'
import {
  strategiskaPartners,
  partnerKopplingar,
  partnerAnalys,
} from '../data/strategi'

// Sida för strategiska partnerskap. Listar alla partners och vilka
// initiativ de är kopplade till, samt ett enkelt taggmoln.
export default function Partnerships() {
  const { initiativ, oppnaDetalj } = useApp()

  // Bygg upp en mappning partner → lista med initiativ.
  const partnerKarta = useMemo(() => {
    const karta = new Map()
    initiativ.forEach((i) => {
      ;(i.partners || []).forEach((p) => {
        if (!karta.has(p)) karta.set(p, [])
        karta.get(p).push(i)
      })
    })
    // Sortera efter antal kopplade initiativ (störst först).
    return [...karta.entries()].sort((a, b) => b[1].length - a[1].length)
  }, [initiativ])

  const störst = partnerKarta[0]?.[1].length || 1

  return (
    <div className="sida innehåll">
      <header className="sidhuvud">
        <h1 className="sidhuvud__rubrik">Strategiska partnerskap</h1>
        <p className="sidhuvud__ingress">
          Stadens samarbetspartners inom vatteninnovation och de initiativ
          de medverkar i.
        </p>
      </header>

      {/* Strategiska avtalspartners + analys */}
      <section className="block glas">
        <h2>Strategiska partners</h2>
        <p className="prosa">
          Tydligast blir det strategiska arbetet när vi lyfter de partners
          staden har samverkansavtal med. Avtalspartners är markerade nedan.
        </p>
        <div className="strategiska-partners">
          {strategiskaPartners.map((p) => {
            const känd = KANDA_PARTNERS[p.kort]
            return (
              <div key={p.kort} className="strategisk-partner">
                <span className="strategisk-partner__kort">{p.kort}</span>
                {känd && (
                  <span className="strategisk-partner__namn">{känd.namn}</span>
                )}
                {p.avtal && (
                  <span className="strategisk-partner__avtal">
                    Samverkansavtal
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <h3>Etablerade kopplingar till projekt</h3>
        <ul className="koppling-lista">
          {partnerKopplingar.map((k) => (
            <li key={k.projekt}>
              <strong>{k.projekt}</strong>
              <span>{k.partners.join(' · ')}</span>
            </li>
          ))}
        </ul>

        <p className="prosa block__notis">{partnerAnalys}</p>
      </section>

      {/* Taggmoln – storleken speglar antal kopplade initiativ */}
      <h2 className="sektion__rubrik" style={{ marginBottom: '1rem' }}>
        Alla partners i portföljen
      </h2>
      <section className="taggmoln glas">
        {partnerKarta.map(([partner, lista]) => {
          // Skala teckenstorlek mellan 1 och 2.2 rem.
          const skala = 1 + (lista.length / störst) * 1.2
          return (
            <span
              key={partner}
              className="taggmoln__tagg"
              style={{ fontSize: `${skala}rem` }}
              title={`${lista.length} initiativ`}
            >
              {partner}
              <small>{lista.length}</small>
            </span>
          )
        })}
      </section>

      {/* Lista med partners och deras initiativ */}
      <section className="partner-lista">
        {partnerKarta.map(([partner, lista]) => {
          const känd = KANDA_PARTNERS[partner]
          return (
            <article key={partner} className="partner-kort glas">
              <div className="partner-kort__huvud">
                <h2 className="partner-kort__namn">{partner}</h2>
                {känd && (
                  <a
                    href={känd.url}
                    target="_blank"
                    rel="noreferrer"
                    className="partner-kort__lank"
                  >
                    {känd.namn} ↗
                  </a>
                )}
              </div>
              <span className="partner-kort__antal">
                {lista.length} initiativ
              </span>
              <ul className="partner-kort__initiativ">
                {lista.map((i) => (
                  <li key={i.id}>
                    <button
                      className="lank-knapp"
                      onClick={() => oppnaDetalj(i)}
                    >
                      {i.namn}
                    </button>
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </section>
    </div>
  )
}
