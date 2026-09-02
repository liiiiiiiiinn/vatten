import { useState } from 'react';

const STEG_KEYS = ['steg1', 'steg2', 'steg3'];

export default function StaffingLadder({ steg, tabell, summa, antal }) {
  const [active, setActive] = useState(0);
  const key = STEG_KEYS[active];
  const s = steg[active];

  return (
    <div>
      <div className="tab-bar">
        {steg.map((st, i) => (
          <button
            key={st.steg}
            className={`tab-btn${active === i ? ' tab-btn--active' : ''}`}
            onClick={() => setActive(i)}
          >
            {st.steg}
          </button>
        ))}
      </div>

      <div className="card">
        <h4 style={{ marginTop: 0 }}>{s.steg}</h4>
        <p className="small text-muted">{s.omfattning}</p>
        <p className="small">{s.vad_klarar}</p>
        <div className="stat-tile-grid mt-24">
          <div className="stat-tile">
            <div className="stat-tile__value">{s.personer}</div>
            <div className="stat-tile__desc">personer</div>
          </div>
          <div className="stat-tile">
            <div className="stat-tile__value">{s.arsarbetskrafter}</div>
            <div className="stat-tile__desc">årsarbetskrafter</div>
          </div>
        </div>
      </div>

      <div className="table-wrap mt-24">
        <table>
          <thead><tr><th>Roll</th><th className="center">Årsarbetskraft</th></tr></thead>
          <tbody>
            {tabell.map((r) => (
              <tr key={r.roll}>
                <td>{r.roll}</td>
                <td className="center"><strong>{r[key]}</strong></td>
              </tr>
            ))}
            <tr>
              <td><strong>Summa</strong></td>
              <td className="center"><strong>{summa[key]}</strong> ({antal[key]} personer)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
