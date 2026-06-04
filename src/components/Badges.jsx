import {
  STATUS_FARGER,
  TREND_FARGER,
  TREND_KORT,
} from '../data/constants'

// Statusindikator med trafikljusfärg (Aktivt=grön, Planerat=blå,
// Ansökt=gul, Avslutat=grå).
export function StatusBadge({ status }) {
  const farg = STATUS_FARGER[status] || '#8a98a8'
  return (
    <span className="status-badge" style={{ '--status-farg': farg }}>
      <span className="status-badge__prick" />
      {status}
    </span>
  )
}

// Trend-badge med distinkt färg per trend.
export function TrendBadge({ trend, kort = false }) {
  const farg = TREND_FARGER[trend] || '#1B3A5C'
  const text = kort ? TREND_KORT[trend] || trend : trend
  return (
    <span className="trend-badge" style={{ background: farg }}>
      {text}
    </span>
  )
}

// Enkel chip-tagg (t.ex. för partners eller fas).
export function Chip({ children, title }) {
  return (
    <span className="chip" title={title}>
      {children}
    </span>
  )
}
