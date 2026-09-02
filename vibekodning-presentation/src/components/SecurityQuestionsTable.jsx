import { useMemo, useState } from 'react';

const STATUS_COLORS = {
  KLART: { bg: '#dff3ea', text: '#0f6b47' },
  DELVIS: { bg: '#fdf1e2', text: '#7a4a10' },
  RUTIN: { bg: '#f2f3f5', text: '#5a6472' },
};

export default function SecurityQuestionsTable({ fragor }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('alla');

  const filtered = useMemo(() => {
    return fragor.filter((f) => {
      if (status !== 'alla' && f.status !== status) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return f.fraga.toLowerCase().includes(q) || f.svar.toLowerCase().includes(q);
      }
      return true;
    });
  }, [fragor, query, status]);

  const statuses = ['alla', 'KLART', 'DELVIS', 'RUTIN'];

  return (
    <div>
      <div className="filter-bar">
        {statuses.map((s) => (
          <button
            key={s}
            className={`filter-chip${status === s ? ' filter-chip--active' : ''}`}
            onClick={() => setStatus(s)}
          >
            {s === 'alla' ? 'Alla' : s}
          </button>
        ))}
        <input
          type="search"
          className="filter-search"
          placeholder="Sök fråga eller svar…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <p className="small text-muted">{filtered.length} av {fragor.length} frågor visas.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th style={{ width: 32 }}>#</th>
              <th>Fråga</th>
              <th>Svar</th>
              <th style={{ width: 90 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((f) => {
              const c = STATUS_COLORS[f.status];
              return (
                <tr key={f.nr}>
                  <td>{f.nr}</td>
                  <td style={{ fontWeight: 600 }}>{f.fraga}</td>
                  <td className="small">{f.svar}</td>
                  <td>
                    <span
                      className="status-badge-inline"
                      style={{ background: c.bg, color: c.text, border: `1px solid ${c.text}33` }}
                    >
                      {f.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
