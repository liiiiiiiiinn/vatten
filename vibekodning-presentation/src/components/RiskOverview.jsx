import { useState } from 'react';

function RiskLevel({ label }) {
  // "3 - allvarliga" -> extrahera siffran för färg
  const num = parseInt(label);
  const color = num >= 3 ? '#c0392b' : num === 2 ? '#e79a3c' : '#0f6b47';
  return <span style={{ color, fontWeight: 700 }}>{label}</span>;
}

function DelriskRow({ dr }) {
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <p style={{ margin: '0 0 10px', fontWeight: 600 }}>{dr.beskrivning}</p>
      <div className="grid-2">
        <div className="small">
          <strong>Före åtgärd</strong><br />
          Sannolikhet: <RiskLevel label={dr.sannolikhet_fore} /><br />
          Konsekvens: <RiskLevel label={dr.konsekvens_fore} /><br />
          Riskvärde: <strong>{dr.riskvarde_fore}</strong>
        </div>
        <div className="small">
          <strong>Efter åtgärd</strong><br />
          Sannolikhet: <RiskLevel label={dr.sannolikhet_efter} /><br />
          Konsekvens: <RiskLevel label={dr.konsekvens_efter} /><br />
          Riskvärde: <strong>{dr.riskvarde_efter}</strong>
        </div>
      </div>
      <p className="small mt-24" style={{ marginBottom: 4 }}><strong>Åtgärd:</strong> {dr.atgard}</p>
      <p className="small text-muted" style={{ margin: 0 }}>
        Ansvarig: {dr.ansvarig} · Status: {dr.status_atgard} · Ägare kvarstående risk: {dr.agare_kvarstaende}
      </p>
      {dr.kommentar && <p className="small text-muted" style={{ marginTop: 6 }}>{dr.kommentar}</p>}
    </div>
  );
}

export default function RiskOverview({ risker }) {
  const [open, setOpen] = useState(null);

  return (
    <div>
      {risker.map((risk) => {
        const isOpen = open === risk.risk_nr;
        return (
          <div className="card" key={risk.risk_nr} style={{ marginBottom: 12 }}>
            <button
              onClick={() => setOpen(isOpen ? null : risk.risk_nr)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                alignItems: 'center',
              }}
            >
              <span style={{ fontWeight: 700 }}>Risk {risk.risk_nr}. {risk.titel}</span>
              <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="mt-24">
                <p className="small text-muted">{risk.beskrivning_overgripande}</p>
                {risk.delrisker && risk.delrisker.length > 0
                  ? risk.delrisker.map((dr, i) => <DelriskRow key={i} dr={dr} />)
                  : (
                    <p className="small">{risk.status_sammanfattning}</p>
                  )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
