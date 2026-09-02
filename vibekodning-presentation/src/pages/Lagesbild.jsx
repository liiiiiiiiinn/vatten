import { useDataFile } from '../hooks/useDataFile.js';
import Loader from '../components/Loader.jsx';
import ProgressIndicator from '../components/ProgressIndicator.jsx';
import StatusList from '../components/StatusList.jsx';
import AppGallery from '../components/AppGallery.jsx';
import NeedsMatrix from '../components/NeedsMatrix.jsx';
import BarChart from '../components/BarChart.jsx';
import StatTiles from '../components/StatTiles.jsx';

export default function Lagesbild() {
  const { data, loading } = useDataFile('lagesbild');

  if (loading || !data) return <Loader />;

  const { metadata } = data;
  const n2 = data.avsnitt_2_nulage;
  const n3 = data.avsnitt_3_behovsmatris;
  const n4 = data.avsnitt_4_appgalleri;
  const n5 = data.avsnitt_5_monster;
  const n6 = data.avsnitt_6_omvarld;
  const n7 = data.avsnitt_7_livscykelforvantningar;
  const n8 = data.avsnitt_8_plattformskrav;
  const n9 = data.avsnitt_9_medskick;

  return (
    <div>
      <div className="container">
        <ProgressIndicator currentStep={1} />
      </div>

      <section className="section container">
        <div className="eyebrow">Spår 1</div>
        <h1 className="section-title">{metadata.titel}</h1>
        <p className="section-intro">{metadata.undertitel}</p>
        <div className="stat-tile-grid" style={{ marginBottom: 8 }}>
          <div className="card stat-tile"><div className="stat-tile__value">{metadata.antal_forvaltningar}</div><div className="stat-tile__desc">förvaltningar</div></div>
          <div className="card stat-tile"><div className="stat-tile__value">{metadata.antal_intervjuer}</div><div className="stat-tile__desc">intervjuer</div></div>
          <div className="card stat-tile"><div className="stat-tile__value">{metadata.antal_kartlagda_losningar}</div><div className="stat-tile__desc">kartlagda lösningar</div></div>
          <div className="card stat-tile"><div className="stat-tile__value">{metadata.publicerad}</div><div className="stat-tile__desc">publicerad</div></div>
        </div>
      </section>

      {/* Nuläge */}
      <section className="section container">
        <h2 className="section-title">{n2.titel}</h2>
        <p className="section-intro">{n2.ingress}</p>
        <p>{n2.brodtext}</p>
        <div className="app-grid mt-24">
          {n2.nyckelinsikter.map((k) => (
            <div className="card" key={k.titel}>
              <h4 style={{ marginTop: 0 }}>{k.titel}</h4>
              <p className="small" style={{ margin: 0 }}>{k.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Behovsmatris */}
      <section className="section container">
        <h2 className="section-title">{n3.titel}</h2>
        <p className="section-intro">{n3.ingress}</p>
        <NeedsMatrix rader={n3.rader} />
      </section>

      {/* Appgalleri */}
      <section className="section container">
        <h2 className="section-title">{n4.titel}</h2>
        <p className="section-intro">{n4.ingress}</p>
        <AppGallery appar={n4.appar} forvaltningar={metadata.forvaltningar} />
      </section>

      {/* Mönster */}
      <section className="section container">
        <h2 className="section-title">{n5.titel}</h2>
        <p className="section-intro">{n5.ingress}</p>
        <div className="card">
          <BarChart items={n5.monster.map((m) => ({ label: m.namn, value: m.antal }))} />
        </div>
        <details className="collapsible mt-24">
          <summary>Gränsdragning: idévisualisering vs. dashboard</summary>
          <p className="small">{n5.gransdragning}</p>
        </details>
        <ul className="mt-24">
          {n5.indikationer.map((i, idx) => <li key={idx} className="small" style={{ marginBottom: 8 }}>{i}</li>)}
        </ul>
      </section>

      {/* Omvärld */}
      <OmvarldSection n6={n6} />

      {/* Livscykelförväntningar */}
      <section className="section container">
        <h2 className="section-title">{n7.titel}</h2>
        <p className="section-intro">{n7.ingress} <em>Underlag till Spår 3 — se fördjupning där.</em></p>
        {n7.faser.map((fas) => (
          <details className="collapsible card mt-24" key={fas.nr} open={fas.nr <= 2}>
            <summary>{fas.nr}. {fas.namn}</summary>
            <ul>
              {fas.punkter.map((p, i) => (
                <li key={i} className="small" style={{ marginBottom: 6 }}>
                  {p.text} <span className="text-muted">({p.forvaltningar.join(', ')})</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </section>

      {/* Plattformskrav */}
      <section className="section container">
        <h2 className="section-title">{n8.titel}</h2>
        <p className="section-intro">{n8.ingress} <em>Underlag till Spår 4 — se fördjupning där.</em></p>
        {n8.teman.map((tema) => (
          <details className="collapsible card mt-24" key={tema.nr}>
            <summary>{tema.nr}. {tema.namn}</summary>
            <ul>
              {tema.krav.map((k, i) => (
                <li key={i} className="small" style={{ marginBottom: 6 }}>
                  {k.text} <span className="text-muted">({k.forvaltningar.join(', ')})</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </section>

      {/* Medskick */}
      <section className="section container">
        <h2 className="section-title">{n9.titel}</h2>
        <p className="section-intro">{n9.ingress}</p>
        <div className="app-grid">
          {n9.teman.map((tema) => (
            <div className="card" key={tema.nr}>
              <div className="eyebrow">{tema.nr}</div>
              <h4 style={{ marginTop: 0 }}>{tema.titel}</h4>
              <ul style={{ paddingLeft: 18 }}>
                {tema.punkter.map((p, i) => <li key={i} className="small" style={{ marginBottom: 6 }}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="container">
        <StatusList pageId="spar-1-lagesbild" />
      </div>
    </div>
  );
}

function OmvarldSection({ n6 }) {
  return (
    <section className="section container">
      <h2 className="section-title">{n6.titel}</h2>
      <p className="section-intro">{n6.ingress}</p>

      <h3>Nuläget i Sverige</h3>
      <p>{n6.nulaget_sverige.text}</p>
      <ul>
        {n6.nulaget_sverige.punkter.map((p, i) => <li key={i} className="small" style={{ marginBottom: 8 }}>{p}</li>)}
      </ul>

      <div className="grid-2 mt-24">
        {n6.eu_perspektiv.map((e) => (
          <div className="card" key={e.titel}>
            <h4 style={{ marginTop: 0 }}>{e.titel}</h4>
            <p className="small" style={{ margin: 0 }}>{e.text}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-32">Globala läget i siffror</h3>
      <StatTiles items={n6.globala_laget} />

      <div className="card mt-24" style={{ borderLeft: '4px solid var(--color-status-oppet-border)' }}>
        <strong>NCSC-varning:</strong> <span className="small">{n6.ncsc_varning}</span>
      </div>

      <h3 className="mt-32">Sammanfattande bild</h3>
      <div className="app-grid">
        {n6.sammanfattande_bild.map((s) => (
          <div className="card" key={s.nr}>
            <h4 style={{ marginTop: 0 }}>{s.titel}</h4>
            <p className="small" style={{ margin: 0 }}>{s.text}</p>
          </div>
        ))}
      </div>

      <div className="grid-2 mt-32">
        <div>
          <h4>Varför stopp inte fungerar</h4>
          <ul>{n6.varfor_stopp_inte_fungerar.map((t, i) => <li key={i} className="small" style={{ marginBottom: 8 }}>{t}</li>)}</ul>
        </div>
        <div>
          <h4>Varför bara acceptera är fel</h4>
          <ul>{n6.varfor_bara_acceptera_ar_fel.map((t, i) => <li key={i} className="small" style={{ marginBottom: 8 }}>{t}</li>)}</ul>
        </div>
      </div>

      <details className="collapsible mt-32">
        <summary>Källor ({Object.values(n6.kallor).flat().filter((x) => x.titel).length})</summary>
        {Object.entries(n6.kallor).map(([grupp, val]) => {
          if (grupp === 'kallnot') return null;
          return (
            <div key={grupp} className="mt-24">
              <strong className="small">{grupp.replaceAll('_', ' ')}</strong>
              <ul>
                {val.map((k, i) => <li key={i} className="small">{k.titel}</li>)}
              </ul>
            </div>
          );
        })}
        <p className="small text-muted mt-24">{n6.kallor.kallnot}</p>
      </details>
    </section>
  );
}
