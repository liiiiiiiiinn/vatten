import { StatusBadge, TrendBadge, Chip } from './Badges'
import { useApp } from '../context/AppContext'

// Glassmorphism-kort som visar ett initiativ i översikts- och portföljvyn.
// Klick öppnar detaljmodalen.
export default function InitiativeCard({ initiativ }) {
  const { oppnaDetalj } = useApp()
  const { namn, trend, status, fas, partners = [], beskrivning } = initiativ

  return (
    <article
      className="kort"
      tabIndex={0}
      role="button"
      onClick={() => oppnaDetalj(initiativ)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          oppnaDetalj(initiativ)
        }
      }}
    >
      <div className="kort__topp">
        <TrendBadge trend={trend} kort />
        <StatusBadge status={status} />
      </div>

      <h3 className="kort__namn">{namn}</h3>
      <p className="kort__beskrivning">{beskrivning}</p>

      <div className="kort__botten">
        {fas && <span className="kort__fas">Fas: {fas}</span>}
        {partners.length > 0 && (
          <div className="kort__partners">
            {partners.map((p) => (
              <Chip key={p}>{p}</Chip>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
