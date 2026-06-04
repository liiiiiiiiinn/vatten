// Centrala konstanter: enum-värden, färger och visuella mappningar.
// Allt som rör datamodellens fasta värden samlas här för enkel underhållbarhet.

// De tre trenderna i portföljen.
export const TRENDER = [
  'Cirkulära vatten- och resurssystem',
  'Säkerhet, beredskap och digitalisering',
  'Marina miljöer',
]

// Typ av initiativ.
export const TYPER = [
  'Etablerat projekt',
  'Innovationsinitiativ',
  'Strategiskt partnerskap',
]

// Status för ett initiativ.
export const STATUSAR = ['Aktivt', 'Planerat', 'Avslutat', 'Ansökt']

// Fas i utvecklingen.
export const FASER = ['Förstudie', 'Pilot', 'Skalning', 'Drift']

// Färgkodning för status (trafikljusprincip).
// Aktivt = grön, Planerat = blå, Ansökt = gul, Avslutat = grå.
export const STATUS_FARGER = {
  Aktivt: '#2e9e5b',
  Planerat: '#2f80ed',
  Ansökt: '#e0a92e',
  Avslutat: '#8a98a8',
}

// Distinkt färg per trend.
// Cirkulära system = turkos, Säkerhet & digitalisering = mörkblå,
// Marina miljöer = havsgrön.
export const TREND_FARGER = {
  'Cirkulära vatten- och resurssystem': '#17a2b8',
  'Säkerhet, beredskap och digitalisering': '#1B3A5C',
  'Marina miljöer': '#2a9d8f',
}

// Kort etikett per trend (för badges där hela namnet blir för långt).
export const TREND_KORT = {
  'Cirkulära vatten- och resurssystem': 'Cirkulära system',
  'Säkerhet, beredskap och digitalisering': 'Säkerhet & digitalisering',
  'Marina miljöer': 'Marina miljöer',
}

// Kända strategiska partners med beskrivning (används på partnerskapssidan).
export const KANDA_PARTNERS = {
  LU: { namn: 'Lunds universitet', url: 'https://www.lu.se' },
  LTH: { namn: 'Lunds Tekniska Högskola', url: 'https://www.lth.se' },
  IVL: {
    namn: 'IVL Svenska Miljöinstitutet',
    url: 'https://www.ivl.se',
  },
  RISE: {
    namn: 'RISE Research Institutes of Sweden',
    url: 'https://www.ri.se',
  },
  NSVA: {
    namn: 'Nordvästra Skånes Vatten och Avlopp',
    url: 'https://www.nsva.se',
  },
}
