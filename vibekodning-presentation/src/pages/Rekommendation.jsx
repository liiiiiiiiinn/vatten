import { useDataFiles } from '../hooks/useDataFile.js';
import Loader from '../components/Loader.jsx';
import ProgressIndicator from '../components/ProgressIndicator.jsx';
import StatusPost from '../components/StatusPost.jsx';

export default function Rekommendation() {
  const { data, loading } = useDataFiles([
    'dpia_konsekvensbedomning',
    'supportbemanning',
    'hardware_alternativ',
    'oppna_beslut',
  ]);

  if (loading || !data) return <Loader />;

  const dpia = data.dpia_konsekvensbedomning;
  const support = data.supportbemanning;
  const hw = data.hardware_alternativ;
  const alla = data.oppna_beslut.poster;

  const mandatPost = alla.find((p) => p.id === 'mandat-beslutsforum');
  const arFortfarandeOppet = mandatPost?.typ === 'öppet_beslut';
  const sidbeteckning = arFortfarandeOppet
    ? 'Detta är underlag för godkännande att gå vidare till linjen — inte i sig ett formellt beslutstillfälle.'
    : 'Detta är beslutsunderlag.';

  const akut = [
    { text: support.forslag_till_beslut[0], kalla: 'Supportbemanning' },
    { text: support.forslag_till_beslut[1], kalla: 'Supportbemanning' },
  ];
  const innanPersonuppgifter = dpia.sammantagen_bedomning.villkor.map((v) => ({ text: v, kalla: 'DPIA' }));
  const innanBredare = [
    { text: support.forslag_till_beslut[2], kalla: 'Supportbemanning' },
    ...hw.nasta_steg.map((n) => ({ text: n, kalla: 'Hårdvaruunderlag' })),
  ];

  return (
    <div>
      <div className="container">
        <ProgressIndicator currentStep={5} />
      </div>

      <section className="section container">
        <div className="eyebrow">Steg 5 · Slutpunkt</div>
        <h1 className="section-title">Rekommendation</h1>
        <p className="section-intro">{sidbeteckning}</p>

        <div className="recommendation-banner">
          <h2>Arbetsgruppens rekommendation</h2>
          <p>
            Arbetsgruppen rekommenderar att Helsingborgs stad möjliggör AI-genererad
            apputveckling i förvaltningarna — under förutsättning att villkoren nedan
            uppfylls i den ordning brådskan kräver. FormA(I) visar redan idag att det
            går att göra detta säkert och med verkligt värde i drift. Det som återstår
            är inte att avgöra om det går, utan att fatta de beslut som i dag står
            öppna, så att arbetet kan skalas upp.
          </p>
        </div>

        <h3 className="mt-32">Villkor, grupperade efter brådska</h3>

        <div className="condition-group mt-24">
          <div className="condition-group__title">
            <span className="urgency-dot urgency-dot--akut" /> Akut
          </div>
          <ul className="condition-list">
            {akut.map((v, i) => <li key={i}>{v.text} <span className="text-muted small">— {v.kalla}</span></li>)}
          </ul>
        </div>

        <div className="condition-group">
          <div className="condition-group__title">
            <span className="urgency-dot urgency-dot--persondata" /> Innan skarpa personuppgifter införs
          </div>
          <ul className="condition-list">
            {innanPersonuppgifter.map((v, i) => <li key={i}>{v.text} <span className="text-muted small">— {v.kalla}</span></li>)}
          </ul>
        </div>

        <div className="condition-group">
          <div className="condition-group__title">
            <span className="urgency-dot urgency-dot--brett" /> Innan bredare införande
          </div>
          <ul className="condition-list">
            {innanBredare.map((v, i) => <li key={i}>{v.text} <span className="text-muted small">— {v.kalla}</span></li>)}
          </ul>
        </div>

        <h3 className="mt-32">Samtliga öppna punkter</h3>
        <p className="section-intro">
          Nedan listas samtliga öppna beslut, väntande punkter och preliminära
          bedömningar i underlaget — oavsett vilket spår de hör till.
        </p>
        <div className="status-list__grid">
          {alla.map((post) => <StatusPost key={post.id} post={post} />)}
        </div>
      </section>
    </div>
  );
}
