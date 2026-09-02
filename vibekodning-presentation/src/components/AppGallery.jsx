import { useMemo, useState } from 'react';

const STATUS_CLASS = {
  'I drift': 'drift',
  'Pilot': 'pilot',
  'Prototyp': 'prototyp',
  'Idé': 'ide',
  'Pausad': 'pausad',
  'Oklar': 'oklar',
  'Vilande': 'oklar',
  'Avslutad': 'avslutad',
  'Avslutad/omvandlad': 'avslutad',
};

function statusClass(status) {
  return STATUS_CLASS[status] || 'oklar';
}

export default function AppGallery({ appar, forvaltningar }) {
  const [filter, setFilter] = useState('alla');
  const [query, setQuery] = useState('');

  const colorByKod = useMemo(() => {
    const m = {};
    forvaltningar.forEach((f) => (m[f.kod] = f.farg));
    return m;
  }, [forvaltningar]);

  const filtered = useMemo(() => {
    return appar.filter((app) => {
      if (filter !== 'alla' && app.forvaltning !== filter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          app.namn.toLowerCase().includes(q) ||
          app.beskrivning.toLowerCase().includes(q) ||
          app.nytta.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [appar, filter, query]);

  return (
    <div>
      <div className="filter-bar">
        <button
          className={`filter-chip${filter === 'alla' ? ' filter-chip--active' : ''}`}
          onClick={() => setFilter('alla')}
        >
          Alla ({appar.length})
        </button>
        {forvaltningar.map((f) => {
          const count = appar.filter((a) => a.forvaltning === f.kod).length;
          return (
            <button
              key={f.kod}
              className={`filter-chip${filter === f.kod ? ' filter-chip--active' : ''}`}
              style={filter === f.kod ? { background: f.farg, borderColor: f.farg } : undefined}
              onClick={() => setFilter(f.kod)}
              title={f.namn}
            >
              {f.kod} ({count})
            </button>
          );
        })}
        <input
          type="search"
          className="filter-search"
          placeholder="Sök app…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <p className="small text-muted">{filtered.length} av {appar.length} lösningar visas.</p>

      <div className="app-grid">
        {filtered.map((app) => (
          <div
            className="card app-card"
            key={app.namn}
            style={{ borderLeftColor: colorByKod[app.forvaltning] }}
          >
            <span className={`status-pill status-pill--${statusClass(app.status)}`}>{app.status}</span>
            <div className="app-card__top">
              <h4 className="app-card__name">{app.namn}</h4>
              <span
                className="app-card__forv"
                style={{ background: colorByKod[app.forvaltning] }}
              >
                {app.forvaltning}
              </span>
            </div>
            <p className="app-card__desc">{app.beskrivning}</p>
            <p className="app-card__nytta"><strong>Nytta:</strong> {app.nytta}</p>
            {app.kommentar && <p className="app-card__kommentar">{app.kommentar}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
