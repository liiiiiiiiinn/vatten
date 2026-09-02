import { useDataFiles } from '../hooks/useDataFile.js';
import Loader from '../components/Loader.jsx';
import ProgressIndicator from '../components/ProgressIndicator.jsx';
import StatusList from '../components/StatusList.jsx';
import BarChart from '../components/BarChart.jsx';
import TCOComparison from '../components/TCOComparison.jsx';
import StaffingLadder from '../components/StaffingLadder.jsx';
import EneoComparison from '../components/EneoComparison.jsx';
import StatusPost from '../components/StatusPost.jsx';

export default function TeknikSupport() {
  const { data, loading } = useDataFiles([
    'docker_infrastruktur',
    'hardware_alternativ',
    'supportbemanning',
    'eneo_vs_formai',
    'oppna_beslut',
  ]);

  if (loading || !data) return <Loader />;

  const docker = data.docker_infrastruktur;
  const hw = data.hardware_alternativ;
  const support = data.supportbemanning;
  const eneo = data.eneo_vs_formai;
  const onpremPost = data.oppna_beslut.poster.find((p) => p.id === 'onprem-vs-moln');

  return (
    <div>
      <div className="container">
        <ProgressIndicator currentStep={4} />
      </div>

      <section className="section container">
        <div className="eyebrow">Spår 4</div>
        <h1 className="section-title">Målbild för teknik och support</h1>
        <p className="section-intro">
          Hur infrastrukturen har vuxit, vilka hårdvaruval som finns, vad support kräver
          i olika steg — och hur FormA(I) förhåller sig till Eneo.
        </p>

        {/* Tillväxt */}
        <h3>Tillväxt i antal containrar</h3>
        <div className="card">
          <BarChart
            items={docker.tillvaxt.matpunkter.map((m) => ({ label: m.datum, value: m.containrar }))}
          />
        </div>
        <p className="small text-muted mt-24">{docker.tillvaxt.kommentar} Prognos: {docker.tillvaxt.prognos}</p>

        <h4 className="mt-32">GPU-behov</h4>
        <p className="small">{docker.gpu_behov.dimensionerande_krav}</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Last</th><th>VRAM</th><th>Kommentar</th></tr></thead>
            <tbody>
              {docker.gpu_behov.vram_behov_tabell.map((v, i) => (
                <tr key={i}><td>{v.last}</td><td><strong>{v.vram}</strong></td><td className="small">{v.kommentar}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* On-prem vs moln - öppet beslut */}
        <h3 className="mt-32">Hårdvaruval: on-prem eller moln?</h3>
        {onpremPost && <StatusPost post={onpremPost} />}

        <p className="section-intro mt-24">
          Underlaget presenterar tre alternativ. Valet mellan dem är enligt ovan
          <strong> inte gjort</strong> — jämförelsen nedan visar alternativens ekonomi och
          egenskaper sida vid sida, inte en rekommenderad slutpunkt.
        </p>
        <TCOComparison alternativ={hw.alternativ} jamforelsetabell={hw.jamforelsetabell} />

        {/* Bemanning */}
        <h3 className="mt-32">Bemanningstrappa</h3>
        <p className="section-intro">{support.kort_svar.text} {support.kort_svar.detalj}</p>
        <StaffingLadder
          steg={support.bemanning_tre_steg}
          tabell={support.bemanningstabell_per_roll}
          summa={support.summa_arsarbetskrafter}
          antal={support.antal_personer}
        />

        {/* Eneo vs FormA(I) */}
        <h3 className="mt-32">{eneo.intro.rubrik}</h3>
        <p className="section-intro">{eneo.intro.text}</p>
        <p className="small text-muted">{eneo.intro.huvudpoang}</p>
        <EneoComparison
          jamforelse={eneo.jamforelse}
          vilketSkaJagAnvanda={eneo.vilket_ska_jag_anvanda}
          kortsvaret={eneo.kortsvaret}
        />
      </section>

      <div className="container">
        <StatusList pageId="spar-4-teknik-support" />
      </div>
    </div>
  );
}
