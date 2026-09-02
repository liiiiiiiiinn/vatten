// Lazy-laddning av datafiler ur /data. Varje sida importerar bara det den behöver
// via dynamic import(), så Vite delar upp koden i separata chunkar per fil.
const loaders = {
  projekt_organisation: () => import('../../data/projekt_organisation.json'),
  lagesbild: () => import('../../data/lagesbild.json'),
  docker_infrastruktur: () => import('../../data/docker_infrastruktur.json'),
  hardware_alternativ: () => import('../../data/hardware_alternativ.json'),
  eneo_vs_formai: () => import('../../data/eneo_vs_formai.json'),
  supportbemanning: () => import('../../data/supportbemanning.json'),
  riskanalys_sakerhet: () => import('../../data/riskanalys_sakerhet.json'),
  dpia_konsekvensbedomning: () => import('../../data/dpia_konsekvensbedomning.json'),
  bakom_kulisserna: () => import('../../data/bakom_kulisserna.json'),
  oppna_beslut: () => import('../../data/oppna_beslut.json'),
};

export function loadDataFile(name) {
  const loader = loaders[name];
  if (!loader) throw new Error(`Okänd datafil: ${name}`);
  return loader().then((mod) => mod.default ?? mod);
}
