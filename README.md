# Vatteninnovationsportfölj – Helsingborgs stad

En webbapplikation som samlar och visualiserar alla vattenrelaterade
innovationsinitiativ i Helsingborgs stad. Primär målgrupp är intern
personal, politiker och beslutsfattare. Sajten har vatten som
genomgående tema med våganimationer, blå-gröna gradienter och
glassmorphism-kort.

## Teknikstack

- **React 18** + **Vite** – snabb och enkel frontend utan backend
- **React Router** (HashRouter) – fungerar direkt på GitHub Pages/Netlify
- **localStorage** – all data lagras lokalt i webbläsaren (MVP)
- Ren CSS med CSS-variabler – inga tunga UI-bibliotek

All kod är kommenterad på svenska.

## Kom igång

```bash
# Installera beroenden
npm install

# Kopiera miljövariabler och sätt admin-lösenord
cp .env.example .env

# Starta utvecklingsserver
npm run dev

# Bygg för produktion
npm run build

# Förhandsgranska produktionsbygget lokalt
npm run preview
```

## Admin

- Klicka på **Admin** längst ner i sidfoten och logga in.
- Standardlösenord: `vatten2035` (ändras i `.env` via `VITE_ADMIN_PASSWORD`).
- Sessionen sparas i `localStorage`.
- Inloggad admin kan:
  - Lägga till, redigera och ta bort initiativ
  - Exportera all portföljdata som JSON
  - Importera JSON (för att återställa/migrera data)
  - Återställa till exempeldata
- Admin-verktygen nås via den flytande knappen nere till höger samt
  via "+ Nytt" och nyckelikonen i sidhuvudet.

## Datamodell

Varje initiativ har följande fält:

| Fält | Typ | Beskrivning |
| --- | --- | --- |
| `id` | sträng | Genereras automatiskt |
| `namn` | sträng | Initiativets namn |
| `beskrivning` | text | Längre beskrivning |
| `trend` | enum | Cirkulära vatten- och resurssystem · Säkerhet, beredskap och digitalisering · Marina miljöer |
| `typ` | enum | Etablerat projekt · Innovationsinitiativ · Strategiskt partnerskap |
| `status` | enum | Aktivt · Planerat · Avslutat · Ansökt |
| `fas` | enum | Förstudie · Pilot · Skalning · Drift |
| `partners` | lista | T.ex. `["LU", "IVL", "RISE"]` |
| `kontaktperson` | sträng | Ansvarig kontakt |
| `startår` | number | Startår |
| `länk` | URL | Valfri |
| `anteckningar` | text | Valfri fritext |

Exempeldatan ligger i `src/data/initialData.js` och förfyller
`localStorage` vid första besöket.

## Vyer

1. **Översikt** – hero med våganimation, statistik, trendkort och senast
   tillagda initiativ.
2. **Portfölj** – alla initiativ som kort med filterpanel (trend, typ,
   status, fas, partner) och fritextsökning.
3. **Detaljvy** – modal med alla fält, status-chip, länkbara partners och
   redigeringsknapp för admin.
4. **Matris** – bubbelvy med trend (y-axel) × fas (x-axel).
5. **Partnerskap** – partners (LU, IVL, RISE, LTH, NSVA m.fl.) med
   kopplade initiativ och taggmoln.

## Filstruktur

```
src/
  components/   Återanvändbara komponenter (kort, modaler, filter, header …)
  pages/        Sidor (Home, Portfolio, Matrix, Partnerships)
  context/      Global app-kontext (data + auth)
  data/         Exempeldata och konstanter (enums, färger)
  hooks/        useInitiatives (CRUD) och useAuth
  styles/       theme.css
  App.jsx
  main.jsx
```

## Deploy

Projektet kräver ingen backend och kan deployas direkt:

- **Netlify:** Build command `npm run build`, publish-katalog `dist`.
- **GitHub Pages:** Kör `npm run build` och publicera `dist/`. `base`
  i `vite.config.js` är satt till `./` så att relativa sökvägar fungerar,
  och HashRouter gör att djuplänkar fungerar utan serverkonfiguration.

Datan kan senare flyttas från `localStorage` till t.ex. Supabase genom
att byta ut implementationen i `src/hooks/useInitiatives.js`.
