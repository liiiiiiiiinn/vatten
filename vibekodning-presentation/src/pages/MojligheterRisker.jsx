import { useDataFiles } from '../hooks/useDataFile.js';
import Loader from '../components/Loader.jsx';
import ProgressIndicator from '../components/ProgressIndicator.jsx';
import StatusList from '../components/StatusList.jsx';
import SecurityQuestionsTable from '../components/SecurityQuestionsTable.jsx';
import RiskOverview from '../components/RiskOverview.jsx';
import { useState } from 'react';

export default function MojligheterRisker() {
  const { data, loading } = useDataFiles(['riskanalys_sakerhet', 'dpia_konsekvensbedomning']);
  const [tab, setTab] = useState('risker');

  if (loading || !data) return <Loader />;

  const risk = data.riskanalys_sakerhet;
  const dpia = data.dpia_konsekvensbedomning;

  return (
    <div>
      <div className="container">
        <ProgressIndicator currentStep={2} />
      </div>

      <section className="section container">
        <div className="eyebrow">Spår 2</div>
        <h1 className="section-title">Möjligheter och risker</h1>
        <p className="section-intro">
          Ramar och risknivåer: vad informationssäkerhet frågade om, vad som byggts som svar,
          och det juridiska underlaget (DPIA) för att hantera personuppgifter i plattformen.
        </p>

        <div className="tab-bar">
          <button className={`tab-btn${tab === 'risker' ? ' tab-btn--active' : ''}`} onClick={() => setTab('risker')}>Risköversikt</button>
          <button className={`tab-btn${tab === 'sakerhet' ? ' tab-btn--active' : ''}`} onClick={() => setTab('sakerhet')}>14 säkerhetsfrågor</button>
          <button className={`tab-btn${tab === 'dpia' ? ' tab-btn--active' : ''}`} onClick={() => setTab('dpia')}>DPIA / konsekvensbedömning</button>
        </div>

        {tab === 'risker' && (
          <div>
            <p className="section-intro">
              De sex huvudriskerna som identifierats, med delrisker och sannolikhet/konsekvens
              före och efter åtgärd. Klicka på en risk för att se detaljer.
            </p>
            <RiskOverview risker={risk.de_6_huvudriskerna_fran_riskhantering} />
            <p className="small text-muted mt-24">{risk.sammanfattning_efter_atgarder}</p>
          </div>
        )}

        {tab === 'sakerhet' && (
          <div>
            <p className="section-intro">{risk.de_14_sakerhetsfragorna.intro}</p>
            <SecurityQuestionsTable fragor={risk.de_14_sakerhetsfragorna.fragor} />
            <div className="card mt-24">
              <p className="small" style={{ margin: 0 }}>{risk.de_14_sakerhetsfragorna.viktig_notering}</p>
            </div>
          </div>
        )}

        {tab === 'dpia' && <DpiaChecklist dpia={dpia} />}
      </section>

      <div className="container">
        <StatusList pageId="spar-2-mojligheter-risker" />
      </div>
    </div>
  );
}

function DpiaChecklist({ dpia }) {
  return (
    <div>
      {/* Elastx-motsägelsen — kritisk notering */}
      <div className="status-post status-post--oppet mt-24">
        <div className="status-post__header">
          <span className="status-post__icon">⚠️</span>
          <span className="status-post__label">Viktig notering</span>
        </div>
        <p className="status-post__desc" style={{ marginBottom: 0 }}>{dpia.geografisk_omfattning.viktig_notering}</p>
      </div>

      <h3 className="mt-32">Roller och ansvar</h3>
      <div className="app-grid">
        <div className="card">
          <h4 style={{ marginTop: 0 }}>Personuppgiftsansvarig</h4>
          <p className="small">{dpia.roller_ansvar.personuppgiftsansvarig}</p>
        </div>
        <div className="card">
          <h4 style={{ marginTop: 0 }}>Dataskyddsombud</h4>
          <p className="small">
            {dpia.roller_ansvar.dataskyddsombud.organisation} — {dpia.roller_ansvar.dataskyddsombud.kontaktperson}<br />
            {dpia.roller_ansvar.dataskyddsombud.epost}
          </p>
        </div>
        <div className="card">
          <h4 style={{ marginTop: 0 }}>Ansvarig för DPIA</h4>
          <p className="small">{dpia.roller_ansvar.ansvarig_for_dpia}</p>
        </div>
      </div>
      <p className="small text-muted mt-24">{dpia.roller_ansvar.roller_i_arbetet}</p>

      <h3 className="mt-32">Geografisk omfattning</h3>
      <p className="small">{dpia.geografisk_omfattning.text}</p>
      <p className="small">{dpia.geografisk_omfattning.tredjelandsoverforing.text}</p>
      <div className="status-list__grid mt-24">
        {dpia.geografisk_omfattning.tredjelandsoverforing.att_atgarda.map((a, i) => (
          <div className="status-post status-post--vantar" key={i}>
            <div className="status-post__header">
              <span className="status-post__icon">—</span>
              <span className="status-post__label">Att åtgärda</span>
            </div>
            <p className="status-post__desc" style={{ margin: 0 }}>{a}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-32">Villkor för att gå vidare (sammantagen bedömning)</h3>
      <div className="status-post status-post--preliminar">
        <div className="status-post__header">
          <span className="status-post__icon">ℹ️</span>
          <span className="status-post__label">Preliminär bedömning, ej mätning</span>
        </div>
        <p className="status-post__desc">{dpia.sammantagen_bedomning.forslag}</p>
        <ol style={{ margin: 0, paddingLeft: 18 }}>
          {dpia.sammantagen_bedomning.villkor.map((v, i) => <li key={i} className="small" style={{ marginBottom: 6 }}>{v}</li>)}
        </ol>
      </div>
      <p className="small text-muted mt-24">Under piloten: {dpia.sammantagen_bedomning.under_piloten}</p>

      <h3 className="mt-32">Tröskelanalys — slutsats</h3>
      <div className="card">
        <p style={{ marginTop: 0 }}><strong>{dpia.troskelanalys_sammanfattning.slutsats}</strong> ({dpia.troskelanalys_sammanfattning.antal_uppfyllda_av_9})</p>
        <ul>
          {dpia.troskelanalys_sammanfattning.kriterier_uppfyllda.map((k, i) => <li key={i} className="small" style={{ marginBottom: 6 }}>{k}</li>)}
        </ul>
        <p className="small text-muted">{dpia.troskelanalys_sammanfattning.kriterium_ej_uppfyllt}</p>
      </div>

      <h3 className="mt-32">Personuppgiftsbiträden</h3>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Namn</th><th>Roll</th><th>Notering</th></tr></thead>
          <tbody>
            {dpia.personuppgiftsbitraden.lista.map((b, i) => (
              <tr key={i}><td>{b.namn}</td><td>{b.roll}</td><td className="small">{b.notering || ''}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small text-muted mt-24">{dpia.personuppgiftsbitraden.att_atgarda}</p>
    </div>
  );
}
