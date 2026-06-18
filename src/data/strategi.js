// Strategiskt innehåll för portföljen: uppdrag, trendspaning, vision,
// rekommendationer och partnerskapsanalys.
// Innehållet är medvetet uppmjukat för publik visning – inga namngivna
// personer, ingen intern kritik och inga känsliga ansökningsdetaljer.
// All text går att redigera här på ett ställe.

// ───── Uppdraget ─────
export const uppdraget = {
  ingress:
    'Uppdraget inkom till Enheten för Strategisk Samverkan efter en gemensam förfrågan från Stadsbyggnadsförvaltningen, Miljöförvaltningen och NSVA.',
  syfte:
    'Syftet har varit att stödja parterna i att ta fram ett förslag på en gemensam Vatteninnovationsportfölj för Helsingborgs stad.',
  delar: [
    'Kartläggning av redan etablerade vatteninnovationsområden utifrån etablerade projekt, inklusive utvärderingar.',
    'Kartläggning av redan etablerade samverkanspartners (strategiska partnerskap) i etablerade innovationsprojekt.',
    'Identifiering av potentiella innovationsområden för portföljen.',
  ],
}

// ───── Varför en vatteninnovationsportfölj? ─────
export const varfor = {
  stycken: [
    'En av de tydligaste trenderna är att vatten blir en samhällsplaneringsfråga. Den viktigaste förändringen över tid är att vattenområdet går från att vara en teknisk försörjningsfråga till att bli en strategisk samhällsfråga.',
    'Vatten kopplas allt mer till hela samhällssystem – klimat, hälsa, säkerhet, ekonomi, stadsutveckling, miljö och konkurrenskraft. Lokalt kopplas det framför allt till 5 av stadens 15 brännpunkter i stadens trend- och omvärldsanalys.',
    'För att möta detta skifte behöver Helsingborgs stad etablera en vatteninnovationsportfölj – där innovation i samverkan kan bidra till att hantera trenderna mot en samhällsomställning.',
  ],
}

// De fem lokala brännpunkterna som portföljen främst kopplar till.
// (Från Helsingborgs stads trend- och omvärldsanalys.)
export const BRANNPUNKTER = {
  '04': 'Förändrade förutsättningar för tillväxt',
  '05': 'Slaget om kompetensen',
  '12': 'Fokus på stärkt beredskap',
  '14': 'Omställning mot ett grönare samhälle',
  '15': 'Klimatförändringarna påverkar Helsingborg',
}

// ───── Fördjupning per trend ─────
export const trendDetaljer = {
  'Cirkulära vatten- och resurssystem': {
    ingress:
      'Avloppsvatten betraktas allt mer som en resurs och vattensektorn går från linjära till cirkulära system.',
    block: [
      {
        rubrik: 'Global trend',
        text: 'Vattensektorn går från linjära system – ta vatten, använda, rena, släppa ut – till cirkulära system där vatten, energi, värme, fosfor, kväve och organiskt material återvinns. EU:s reviderade avloppsdirektiv (antaget 2024) skärper kraven: fler agglomerationer, fler föroreningar inklusive mikroföroreningar, samt mål kopplade till energineutralitet.',
      },
      {
        rubrik: 'Svensk trend',
        text: 'Reningsverk behöver successivt utvecklas till resurs- eller produktionsverk. Det handlar inte bara om renare utsläpp, utan om att återvinna energi, näring och vatten på ett säkert sätt. Samtidigt ökar intresset för återbruk av vatten, särskilt i regioner med torka, kapacitetsbrist eller hög förbrukning. Flera kommuner har periodvis haft vattenbrist vid exempelvis bevattning och poolfyllning.',
      },
      {
        rubrik: 'Betydelse 2026–2035',
        text: 'Cirkulära vattensystem blir viktigare både av miljöskäl och försörjningsskäl. Dricksvatten bör i högre grad reserveras för ändamål som kräver dricksvattenkvalitet.',
      },
    ],
    spar: [
      'Återbruk av gråvatten, dagvatten och renat avloppsvatten',
      'Tekniskt vatten till industri, bevattning, spolning och kylning (jfr. Hydrosym och industriell symbios)',
      'Källsorterade avloppssystem i nya stadsdelar',
      'Fosfor- och kväveåtervinning',
      'Värmeåtervinning ur avloppsvatten',
      'Energipositiva eller energineutrala reningsverk',
      'Skala Tre-rör-ut till fler nybyggnads- och omvandlingsområden',
      'Utveckla ”RecoLab 2.0” som permanent test- och certifieringsmiljö',
      'Koppla återvunnet vatten till fastigheter, parker, hamn, industri och urbana odlingar',
      'Affärsmodeller för näringsåtervinning, vattenåterbruk och energidelning',
    ],
    brannpunkter: ['04', '05', '12', '14', '15'],
    fordjupning: {
      rubrik: 'RecoLab och samordnat stöd för källsorterat avloppssystem',
      text: 'Helsingborg har ett unikt innovationsläge genom RecoLabs verksamhet. Förutom drift, testbädd och utställningsdel skapas inom kort ett samordnat stöd för källsorterat avloppssystem. Oceanhamnen är första större stadsdelen med tre-rör-ut; liknande system finns i Hamburg, Ghent och Sneek. Systemet är tekniskt och organisatoriskt mer komplext än konventionella lösningar, och fastighetsägare och BRF:er har ansvar men saknar ofta systemkunskap. Utan samordnat stöd riskerar systemet att uppfattas som ofärdigt och bli svårt att använda som referens för framtida stadsdelar.',
      punkter: [
        'Skapa förutsättningar för långsiktigt fungerande källsorterat avlopp i Oceanhamnen.',
        'Stötta fastighetsägare och BRF:er med kunskap, struktur och riktlinjer.',
        'Säkerställa att systemet fungerar som avsett – tekniskt och organisatoriskt.',
        'Göra Oceanhamnen till referens och förebild för framtida stadsdelar.',
      ],
    },
  },

  'Säkerhet, beredskap och digitalisering': {
    ingress:
      'Ett prioriterat område i Helsingborg med tydlig koppling till forskargruppen LUPREP vid Lunds universitet. En kommande Smart Stad-samordnare kan koppla portföljen till stadens digitaliseringsarbete.',
    block: [
      {
        rubrik: 'Global trend',
        text: 'Vatten blir allt tydligare en säkerhetsfråga – fysisk tillgång, skydd mot föroreningar, cybersäkerhet, extremväder, konflikter, migration och ekonomisk stabilitet. UN World Water Development Report 2024 betonar vatten som en fråga för fred, välstånd och regional stabilitet. Digitalisering ger nya möjligheter men också nya sårbarheter: sensorer, fjärrstyrning, digitala tvillingar, AI och automatiserade styrsystem kräver stark cybersäkerhet och robusta driftlägen.',
      },
      {
        rubrik: 'Svensk trend',
        text: 'Vattenförsörjning har blivit en tydligare del av civilt försvar och krisberedskap. I Helsingborg finns en lokal koppling till cirkulära system – som både kan vara ett verktyg för höjd beredskap och behöver kopplas ihop med digitala lösningar för att fungera optimalt som beredskapsverktyg.',
      },
    ],
    spar: [
      'Robusta cirkulära och decentrala vattenlösningar',
      'Cybersäker drift',
      'Offline-kapabla driftlägen',
      'Gemensam lägesbild för vattenrisker',
      'Gemensam kriskommunikation som motverkar desinformation',
      'Gemensamma digitala tvillingar för drift, planering och incidenthantering',
    ],
    brannpunkter: ['04', '12', '14', '15'],
  },

  'Marina miljöer': {
    ingress:
      'En kraftig omställning mot restaurering, striktare skydd och klimatanpassning för att möta en fortsatt kritisk miljöstatus.',
    block: [
      {
        rubrik: 'Trend och utvecklingsområden',
        text: 'De största trenderna inom marina miljöer präglas av restaurering, striktare skydd och klimatanpassning, med fokus på biologisk mångfald och hållbar samhällsplanering. Ett av de viktigaste utvecklingsområdena är restaurering av kustekosystem – aktiv återställning av sjögräsängar, våtmarker och rev för att binda koldioxid och gynna fiskpopulationer. Här har Helsingborg flera projekt som kan anses innovativa och i framkant.',
      },
    ],
    spar: [
      'Restaurering av kustekosystem (sjögräsängar, våtmarker och rev)',
      'Levande havsväggar och strukturplattor på kajkanter',
      'Marina stadsparker som synliggör livet under ytan',
      'Hållbar urban havsodling',
      'Kunskap och invånarengagemang kring havet',
    ],
    brannpunkter: ['14', '15'],
  },
}

// ───── Portföljvision: Vattenpositiv stad 2035 ─────
export const vision = {
  rubrik: 'Vattenpositiv stad 2035',
  fokus:
    'Göra vatten till en aktiv del av stadsutveckling, markanvändning och livskvalitet. Portföljen passar om Helsingborg vill använda vatten som en strategisk stadsbyggnadsresurs snarare än enbart som teknisk infrastruktur.',
  omraden: [
    {
      omrade: 'Vattenbudget i detaljplaner',
      syfte: 'Säkerställa att varje stadsdel hanterar sitt vattenansvar.',
      exempel:
        'Krav på lokal fördröjning, återbruk, infiltration och minskad belastning på VA-systemet.',
    },
    {
      omrade: 'Multifunktionella blågröna ytor',
      syfte:
        'Kombinera skyfallshantering, rekreation, biologisk mångfald (även marint) och värmereducering.',
      exempel:
        'Parker, skolgårdar, torg och gator som tillfälligt magasinerar vatten. Stadsutveckling ut i vattnet.',
    },
    {
      omrade: 'Vattenpositiva stadsdelar',
      syfte:
        'Nya områden ska minska systembelastningen snarare än öka den.',
      exempel:
        'Kriterier för lägre dricksvattenanvändning, mer lokal hantering och återvunnet vatten.',
    },
    {
      omrade: 'Återbruk av dagvatten och gråvatten',
      syfte: 'Minska behovet av dricksvatten för fel användningar.',
      exempel:
        'Bevattning, spolning, tekniskt vatten, parkdrift och fastighetsnära återbruk.',
    },
    {
      omrade: 'Planeringsverktyg för blågrön nytta',
      syfte: 'Göra vattennytta mätbar i stadsbyggnadsbeslut.',
      exempel:
        'Verktyg som visar klimatnytta, social nytta, ekosystemnytta och investeringskostnad.',
    },
    {
      omrade: 'Vatten som synlig stadskvalitet',
      syfte: 'Öka acceptans och skapa attraktiva miljöer.',
      exempel:
        'Öppna vattenstråk, regnbäddar, fördröjningsytor och urbana våtmarker.',
    },
    {
      omrade: 'Cirkulära lösningar',
      syfte:
        'Reducera trycket på gängse infrastruktur och öka den lokala beredskapen.',
      exempel:
        'Skalning av Tre-rör-ut, utveckling av RECO-konceptet och industriell symbios.',
    },
    {
      omrade: 'Beredskap',
      syfte:
        'Säkerställa hållbarhet och robusthet i lösningarna, med lokalt perspektiv.',
      exempel: 'Lokal industriell symbios.',
    },
  ],
  princip:
    'Varje stadsutvecklingsprojekt ska förbättra stadens vattenbalans. Det betyder att nya kvarter ska bidra till fördröjning, återbruk, återvinning, kylning och rening.',
  matkriterier: [
    'Vattenbesparing – återvinna, dela och rena vatten.',
  ],
  matNotis:
    'Fler mätkriterier tas fram i det fortsatta arbetet med portföljens roadmap.',
  passarFor: [
    'Nya stadsdelar och omvandlingsområden',
    'Skolor, parker och offentliga miljöer',
    'Oceanhamnen, stadsförnyelseområden och framtida exploateringar',
    'Områden där klimatanpassning och beredskap kombineras med attraktiv stadsmiljö',
  ],
}

// ───── Rekommendationer framåt ─────
export const rekommendationer = [
  {
    rubrik: 'Besluta om mission och vision',
    text: 'Slå fast vad portföljen ska nå – en tydlig mission och vision ger riktning åt allt fortsatt arbete.',
  },
  {
    rubrik: 'Ta fram roadmaps',
    text: 'Utveckla en transition roadmap och en technical roadmap (jfr. Hydrosym) för att stärka de variabler portföljen kan bedömas och styras på – och bygg in dessa i den digitala portföljen.',
  },
]

// ───── Strategiska partnerskap ─────
// Partners som staden har samverkansavtal med markeras med avtal: true.
export const strategiskaPartners = [
  { kort: 'LU', avtal: true },
  { kort: 'IVL', avtal: true },
  { kort: 'RISE', avtal: true },
  { kort: 'LTH', avtal: false },
  { kort: 'NSVA', avtal: false },
]

// Tydligt etablerade kopplingar mellan strategiska partners och projekt.
export const partnerKopplingar = [
  { projekt: 'Arcadia', partners: ['LU'] },
  { projekt: 'Improve Aquatic Life', partners: ['LU'] },
  { projekt: 'Cirkulär utvecklingshub', partners: ['LU'] },
  { projekt: 'Hydrosym', partners: ['IVL', 'LTH'] },
  { projekt: 'EHLSA', partners: ['LU'] },
]

export const partnerAnalys =
  'Akademin finns generellt med i projekten, men det finns en stor outnyttjad potential i att använda stadens strategiska partnerskap mer systematiskt – särskilt avtalspartnerna LU, IVL och RISE. Framåt finns stora möjligheter att samordna kommande projekt för tätare och mer strategisk samverkan.'
