import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilterPanel from '../components/FilterPanel'
import InitiativeCard from '../components/InitiativeCard'
import { useApp } from '../context/AppContext'

// Standardvärden för filterläget.
const tomtFilter = {
  sok: '',
  trend: '',
  typ: '',
  status: '',
  fas: '',
  partner: '',
}

// Portföljvy: alla initiativ som kort med filterpanel och sökruta.
export default function Portfolio() {
  const { initiativ } = useApp()
  const [searchParams] = useSearchParams()
  const [filter, setFilter] = useState(tomtFilter)

  // Om man kommer från ett trendkort på startsidan finns ?trend=… i URL:en.
  useEffect(() => {
    const trend = searchParams.get('trend')
    if (trend) {
      setFilter((prev) => ({ ...prev, trend }))
    }
  }, [searchParams])

  // Lista över alla unika partners för filterrullgardinen.
  const partners = useMemo(() => {
    const set = new Set()
    initiativ.forEach((i) => (i.partners || []).forEach((p) => set.add(p)))
    return [...set].sort((a, b) => a.localeCompare(b, 'sv'))
  }, [initiativ])

  // Tillämpa alla filter på listan.
  const filtrerade = useMemo(() => {
    const sok = filter.sok.trim().toLowerCase()
    return initiativ.filter((i) => {
      if (filter.trend && i.trend !== filter.trend) return false
      if (filter.typ && i.typ !== filter.typ) return false
      if (filter.status && i.status !== filter.status) return false
      if (filter.fas && i.fas !== filter.fas) return false
      if (filter.partner && !(i.partners || []).includes(filter.partner))
        return false
      if (sok) {
        const text = `${i.namn} ${i.beskrivning}`.toLowerCase()
        if (!text.includes(sok)) return false
      }
      return true
    })
  }, [initiativ, filter])

  return (
    <div className="sida innehåll">
      <header className="sidhuvud">
        <h1 className="sidhuvud__rubrik">Portfölj</h1>
        <p className="sidhuvud__ingress">
          Alla vattenrelaterade innovationsinitiativ i Helsingborgs stad.
        </p>
      </header>

      <div className="portfolj-layout">
        <FilterPanel
          filter={filter}
          setFilter={setFilter}
          partners={partners}
          antal={filtrerade.length}
          totalt={initiativ.length}
        />

        <div className="portfolj-resultat">
          {filtrerade.length > 0 ? (
            <div className="kort-rutnat">
              {filtrerade.map((i) => (
                <InitiativeCard key={i.id} initiativ={i} />
              ))}
            </div>
          ) : (
            <div className="tomt-tillstand glas">
              <p>Inga initiativ matchar dina filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
