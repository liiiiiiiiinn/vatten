import { useMemo, useState } from 'react';

export default function EneoComparison({ jamforelse, vilketSkaJagAnvanda, kortsvaret }) {
  const [tab, setTab] = useState('tabell');
  const [scenario, setScenario] = useState(null);

  const grupperat = useMemo(() => {
    const g = {};
    jamforelse.forEach((rad) => {
      g[rad.kategori] = g[rad.kategori] || [];
      g[rad.kategori].push(rad);
    });
    return g;
  }, [jamforelse]);

  return (
    <div>
      <div className="card" style={{ background: 'var(--color-primary-light)', border: 'none' }}>
        <p style={{ margin: 0 }}>{kortsvaret}</p>
      </div>

      <div className="tab-bar mt-24">
        <button className={`tab-btn${tab === 'tabell' ? ' tab-btn--active' : ''}`} onClick={() => setTab('tabell')}>Full jämförelse</button>
        <button className={`tab-btn${tab === 'scenario' ? ' tab-btn--active' : ''}`} onClick={() => setTab('scenario')}>Vilket ska jag använda?</button>
      </div>

      {tab === 'tabell' && (
        <div>
          {Object.entries(grupperat).map(([kategori, rader]) => (
            <div key={kategori} className="mt-24">
              <h4>{kategori}</h4>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Fråga</th><th>Eneo</th><th>FormA(I)</th></tr></thead>
                  <tbody>
                    {rader.map((r, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 600 }}>{r.fraga}</td>
                        <td className="small">{r.eneo}</td>
                        <td className="small">{r.formai}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'scenario' && (
        <div className="mt-24">
          <p className="section-intro">Klicka på ett scenario för att se vilket verktyg som passar.</p>
          <div className="filter-bar">
            {vilketSkaJagAnvanda.map((s, i) => (
              <button
                key={i}
                className={`filter-chip${scenario === i ? ' filter-chip--active' : ''}`}
                onClick={() => setScenario(i)}
              >
                {s.scenario}
              </button>
            ))}
          </div>
          {scenario !== null && (
            <div className="card">
              <p className="small text-muted" style={{ margin: 0 }}>Scenario</p>
              <p style={{ marginTop: 4 }}>{vilketSkaJagAnvanda[scenario].scenario}</p>
              <div className="eyebrow">Använd</div>
              <h3 style={{ margin: '4px 0 0' }}>{vilketSkaJagAnvanda[scenario].val}</h3>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
