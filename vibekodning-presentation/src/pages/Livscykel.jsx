import { useDataFiles } from '../hooks/useDataFile.js';
import Loader from '../components/Loader.jsx';
import ProgressIndicator from '../components/ProgressIndicator.jsx';
import StatusList from '../components/StatusList.jsx';

const STEG = [
  { key: 1, namn: 'Idé', faser: [1] },
  { key: 2, namn: 'Prototyp', faser: [1] },
  { key: 3, namn: 'Bedömning', faser: [2] },
  { key: 4, namn: 'Pilot / drift', faser: [3] },
  { key: 5, namn: 'Förvaltning / avveckling', faser: [4, 5] },
];

export default function Livscykel() {
  const { data, loading } = useDataFiles(['lagesbild', 'bakom_kulisserna']);

  if (loading || !data) return <Loader />;

  const faser = data.lagesbild.avsnitt_7_livscykelforvantningar.faser;
  const fasByNr = Object.fromEntries(faser.map((f) => [f.nr, f]));
  const involverade = faser.find((f) => f.nr === 6);

  const funktion6 = data.bakom_kulisserna.funktioner.find((f) => f.nr === 6);
  const funktion11 = data.bakom_kulisserna.funktioner.find((f) => f.nr === 11);

  return (
    <div>
      <div className="container">
        <ProgressIndicator currentStep={3} />
      </div>

      <section className="section container">
        <div className="eyebrow">Spår 3</div>
        <h1 className="section-title">Livscykelmodell</h1>
        <p className="section-intro">
          En enkel modell för hur en vibekodad lösning rör sig från idé till avveckling —
          baserad på medarbetarnas förväntningar i lägesbilden och FormA(I):s faktiska
          implementation.
        </p>

        <div className="lifecycle-track">
          {STEG.map((steg) => (
            <div className="lifecycle-node" key={steg.key}>
              <div className="lifecycle-node__line" />
              <div className="lifecycle-node__dot" />
              <div className="card lifecycle-node__card">
                <h4 className="lifecycle-node__title">{steg.namn}</h4>
                {steg.faser.map((fnr) => (
                  <ul key={fnr} style={{ paddingLeft: 18, margin: 0 }}>
                    {fasByNr[fnr].punkter.slice(0, 2).map((p, i) => (
                      <li key={i} className="small" style={{ marginBottom: 6 }}>{p.text}</li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-32">Vilka bör vara involverade</h3>
        <div className="app-grid">
          {involverade.punkter.map((p, i) => (
            <div className="card" key={i}>
              <p className="small" style={{ margin: 0 }}>{p.text}</p>
              <p className="small text-muted" style={{ marginTop: 6, marginBottom: 0 }}>{p.forvaltningar.join(', ')}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-32">Så gör FormA(I) det redan idag</h3>
        <p className="section-intro">
          Två av plattformens funktioner speglar direkt de förväntningar medarbetarna
          uttryckt på klassificering och dokumentation.
        </p>
        <div className="grid-2">
          <div className="card">
            <div className="eyebrow">Funktion {funktion6.nr}</div>
            <h4 style={{ marginTop: 0 }}>{funktion6.titel}</h4>
            <p className="small text-muted">{funktion6.fraga}</p>
            {funktion6.punkter.map((p, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <p className="small" style={{ margin: 0, fontWeight: 600 }}>{p.rubrik}</p>
                <p className="small text-muted" style={{ margin: 0 }}>{p.vanlig_svenska}</p>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="eyebrow">Funktion {funktion11.nr}</div>
            <h4 style={{ marginTop: 0 }}>{funktion11.titel}</h4>
            <p className="small text-muted">{funktion11.fraga}</p>
            {funktion11.punkter.map((p, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <p className="small" style={{ margin: 0, fontWeight: 600 }}>{p.rubrik}</p>
                <p className="small text-muted" style={{ margin: 0 }}>{p.vanlig_svenska}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <StatusList pageId="spar-3-livscykel" />
      </div>
    </div>
  );
}
