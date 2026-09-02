import { Link } from 'react-router-dom';
import { useDataFiles } from '../hooks/useDataFile.js';
import Loader from '../components/Loader.jsx';

const TRACK_ROUTES = {
  1: '/lagesbild',
  2: '/mojligheter-risker',
  3: '/livscykel',
  4: '/teknik-support',
};

export default function Home() {
  const { data, loading } = useDataFiles(['lagesbild', 'bakom_kulisserna', 'projekt_organisation']);

  if (loading || !data) return <Loader />;

  const vibekodning = data.lagesbild.avsnitt_6_omvarld.vad_ar_vibekodning;
  const jobb = data.bakom_kulisserna.hur_mycket_jobb;
  const spar = data.projekt_organisation.fyra_arbetsspar;

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="eyebrow" style={{ color: '#8fd9cd' }}>Beslutsunderlag</div>
          <h1>AI-genererad apputveckling i Helsingborgs stads förvaltningar</h1>
          <p className="lead">
            En lägesbild, en riskanalys och en teknisk målbild — och en rekommendation
            om hur staden bör gå vidare med AI-genererade mikrosystem (vibekodning).
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat__value">{jobb.byggande_daglig_drift_veckor}</div>
              <div className="hero-stat__label">veckor byggande & daglig drift</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat__value">{jobb.samverkande_tjanster}</div>
              <div className="hero-stat__label">samverkande tjänster</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat__value">{jobb.sakerhetslager}</div>
              <div className="hero-stat__label">säkerhetslager</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat__value">{jobb.loggade_steg_rattningar}+</div>
              <div className="hero-stat__label">loggade steg & rättningar</div>
            </div>
          </div>
          <div className="hero-stat__note" style={{ marginTop: 14 }}>{jobb.text}</div>
        </div>
      </section>

      {/* Vad är vibekodning */}
      <section className="section container">
        <div className="eyebrow">På under en minut</div>
        <h2 className="section-title">Vad är vibekodning?</h2>
        <div className="card" style={{ maxWidth: 820 }}>
          <p style={{ margin: 0, fontSize: '1.02rem' }}>{vibekodning}</p>
        </div>
      </section>

      {/* Fyra ingångar */}
      <section className="section container">
        <div className="eyebrow">Fyra arbetsspår</div>
        <h2 className="section-title">Utforska underlaget</h2>
        <p className="section-intro">
          Varje spår fördjupar en del av bilden. Gå igenom dem i ordning — de leder
          fram till en samlad rekommendation som femte och sista steg.
        </p>
        <div className="entry-grid">
          {spar.map((s) => (
            <Link key={s.nr} to={TRACK_ROUTES[s.nr]} className="entry-card">
              <div className="entry-card__num">Spår {s.nr}</div>
              <h3 className="entry-card__title">{s.namn}</h3>
              <p className="entry-card__sub">{s.syfte}</p>
            </Link>
          ))}
          <Link to="/rekommendation" className="entry-card" style={{ background: 'var(--color-primary-light)', borderColor: 'var(--color-primary)' }}>
            <div className="entry-card__num">Steg 5 · Slutpunkt</div>
            <h3 className="entry-card__title">Rekommendation</h3>
            <p className="entry-card__sub">Samlad villkorslista och arbetsgruppens svar på huvudfrågan.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
