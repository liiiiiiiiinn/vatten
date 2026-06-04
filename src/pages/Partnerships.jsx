import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { KANDA_PARTNERS } from '../data/constants'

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

      {/* Taggmoln – storleken speglar antal kopplade initiativ */}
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
