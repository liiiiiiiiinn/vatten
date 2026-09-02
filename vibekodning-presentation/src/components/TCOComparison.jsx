import { useState } from 'react';

export default function TCOComparison({ alternativ, jamforelsetabell }) {
  const [selected, setSelected] = useState(alternativ[0].id);
  const active = alternativ.find((a) => a.id === selected);

  return (
    <div>
      <div className="tab-bar">
        {alternativ.map((a) => (
          <button
            key={a.id}
            className={`tab-btn${selected === a.id ? ' tab-btn--active' : ''}`}
            onClick={() => setSelected(a.id)}
          >
            {a.namn.split('—')[0].trim()}
          </button>
        ))}
      </div>

      <div className="card">
        <h4 style={{ marginTop: 0 }}>{active.namn}</h4>
        <p className="small">{active.beskrivning}</p>

        {active.ekonomi && (
          <div className="table-wrap mt-24">
            <table>
              <tbody>
                {Object.entries(active.ekonomi).map(([k, v]) => (
                  <tr key={k}><td style={{ textTransform: 'capitalize' }}>{k.replaceAll('_', ' ')}</td><td><strong>{v}</strong></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {active.ekonomi_tabell && (
          <div className="table-wrap mt-24">
            <table>
              <thead><tr><th>Spår</th><th>Konfiguration</th><th>kr/mån</th><th>kr/år</th><th>kr/36 mån</th></tr></thead>
              <tbody>
                {active.ekonomi_tabell.map((r, i) => (
                  <tr key={i}><td>{r.spar}</td><td className="small">{r.konfiguration}</td><td>{r.kr_man}</td><td>{r.kr_ar}</td><td>{r.kr_36man}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {active.fordelar && (
          <div className="grid-2 mt-24">
            <div>
              <strong className="small">Fördelar</strong>
              <ul>{active.fordelar.map((f, i) => <li key={i} className="small">{f}</li>)}</ul>
            </div>
            <div>
              <strong className="small">Nackdelar</strong>
              <ul>{active.nackdelar.map((f, i) => <li key={i} className="small">{f}</li>)}</ul>
            </div>
          </div>
        )}

        {active.rekommendation && (
          <p className="small mt-24"><strong>Rekommendation i underlaget:</strong> {active.rekommendation}</p>
        )}
      </div>

      <h4 className="mt-32">Jämförelsetabell</h4>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Aspekt</th><th>Alt 1 — En server</th><th>Alt 2 — Två servrar</th><th>Alt 3 — Virtuell</th></tr></thead>
          <tbody>
            {jamforelsetabell.rader.map((r, i) => (
              <tr key={i}><td>{r.aspekt}</td><td className="small">{r.alt1}</td><td className="small">{r.alt2}</td><td className="small">{r.alt3}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
