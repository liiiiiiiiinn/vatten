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

// Tillgängliga sorteringsalternativ.
const SORTERINGAR = {
  'ar-fallande': { etikett: 'Nyast först', jamfor: (a, b) => (b.startår || 0) - (a.startår || 0) },
  'ar-stigande': { etikett: 'Äldst först', jamfor: (a, b) => (a.startår || 0) - (b.startår || 0) },
  'namn': {
    etikett: 'Namn (A–Ö)',
    jamfor: (a, b) => (a.namn || '').localeCompare(b.namn || '', 'sv'),
  },
  'status': {
    etikett: 'Status',
    jamfor: (a, b) => (a.status || '').localeCompare(b.status || '', 'sv'),
  },
}

// Portföljvy: alla initiativ som kort med filterpanel och sökruta.
export default function Portfolio() {
  const { initiativ } = useApp()
  const [searchParams] = useSearchParams()
  const [filter, setFilter] = useState(tomtFilter)
  const [sortering, setSortering] = useState('ar-fallande')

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

  // Sortera de filtrerade initiativen enligt valt alternativ.
  const sorterade = useMemo(() => {
    const jamfor = SORTERINGAR[sortering]?.jamfor
    return jamfor ? [...filtrerade].sort(jamfor) : filtrerade
  }, [filtrerade, sortering])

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
          <div className="resultat-huvud">
            <span className="resultat-huvud__antal">
              {sorterade.length}{' '}
              {sorterade.length === 1 ? 'initiativ' : 'initiativ'}
            </span>
            <label className="sortering">
              <span>Sortera:</span>
              <select
                value={sortering}
                onChange={(e) => setSortering(e.target.value)}
              >
                {Object.entries(SORTERINGAR).map(([nyckel, { etikett }]) => (
                  <option key={nyckel} value={nyckel}>
                    {etikett}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {sorterade.length > 0 ? (
            <div className="kort-rutnat">
              {sorterade.map((i) => (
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
