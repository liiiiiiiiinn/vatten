import { TRENDER, TYPER, STATUSAR, FASER } from '../data/constants'

// Filterpanel för portföljvyn. Innehåller fritextsök samt rullgardiner
// för trend, typ, status, fas och partner.
// `filter` är ett objekt med valda värden, `setFilter` uppdaterar det.
export default function FilterPanel({
  filter,
  setFilter,
  partners,
  antal,
  totalt,
}) {
  // Uppdaterar ett enskilt filterfält.
  const sätt = (nyckel, värde) =>
    setFilter((prev) => ({ ...prev, [nyckel]: värde }))

  // Återställer alla filter.
  const rensa = () =>
    setFilter({
      sok: '',
      trend: '',
      typ: '',
      status: '',
      fas: '',
      partner: '',
    })

  const harAktivtFilter =
    filter.sok ||
    filter.trend ||
    filter.typ ||
    filter.status ||
    filter.fas ||
    filter.partner

  return (
    <aside className="filter">
      <div className="filter__huvud">
        <h2 className="filter__rubrik">Filter</h2>
        <span className="filter__antal">
          {antal} av {totalt}
        </span>
      </div>

      <label className="filter__falt">
        <span>Sök</span>
        <input
          type="search"
          placeholder="Sök på namn eller beskrivning…"
          value={filter.sok}
          onChange={(e) => sätt('sok', e.target.value)}
        />
      </label>

      <label className="filter__falt">
        <span>Trend</span>
        <select
          value={filter.trend}
          onChange={(e) => sätt('trend', e.target.value)}
        >
          <option value="">Alla trender</option>
          {TRENDER.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="filter__falt">
        <span>Typ</span>
        <select
          value={filter.typ}
          onChange={(e) => sätt('typ', e.target.value)}
        >
          <option value="">Alla typer</option>
          {TYPER.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="filter__falt">
        <span>Status</span>
        <select
          value={filter.status}
          onChange={(e) => sätt('status', e.target.value)}
        >
          <option value="">Alla statusar</option>
          {STATUSAR.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label className="filter__falt">
        <span>Fas</span>
        <select
          value={filter.fas}
          onChange={(e) => sätt('fas', e.target.value)}
        >
          <option value="">Alla faser</option>
          {FASER.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </label>

      <label className="filter__falt">
        <span>Partner</span>
        <select
          value={filter.partner}
          onChange={(e) => sätt('partner', e.target.value)}
        >
          <option value="">Alla partners</option>
          {partners.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>

      {harAktivtFilter && (
        <button className="knapp knapp--liten filter__rensa" onClick={rensa}>
          Rensa filter
        </button>
      )}
    </aside>
  )
}
