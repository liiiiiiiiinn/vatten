import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import InitiativeCard from '../components/InitiativeCard'
import { useApp } from '../context/AppContext'
import { TRENDER, TREND_FARGER, TREND_KORT } from '../data/constants'

// Startsida / översikt: hero, statistik, trendkort och senast
// uppdaterade initiativ.
export default function Home() {
  const { initiativ } = useApp()

  // Statistik för statistik-raden.
  const antalInitiativ = initiativ.length
  const antalAktiva = initiativ.filter((i) => i.status === 'Aktivt').length

  // Unika partners över hela portföljen.
  const allaPartners = new Set()
  initiativ.forEach((i) => (i.partners || []).forEach((p) => allaPartners.add(p)))
  const antalPartners = allaPartners.size

  // Antal initiativ per trend.
  const antalPerTrend = (trend) =>
    initiativ.filter((i) => i.trend === trend).length

  // "Senast uppdaterade" – vi har ingen tidsstämpel, så vi visar de
  // fem översta (nyligen tillagda hamnar först i listan).
  const senaste = initiativ.slice(0, 5)

  return (
    <div className="sida sida--start">
      <HeroSection>
        <div className="hero__knappar">
          <Link to="/portfolj" className="knapp knapp--ljus">
            Utforska portföljen
          </Link>
          <Link to="/matris" className="knapp knapp--genomskinlig">
            Se matrisvyn
          </Link>
        </div>
      </HeroSection>

      <div className="innehåll">
        {/* Statistik-rad */}
        <section className="statistik">
          <div className="statistik__kort glas">
            <span className="statistik__siffra">{antalInitiativ}</span>
            <span className="statistik__etikett">Initiativ totalt</span>
          </div>
          <div className="statistik__kort glas">
            <span className="statistik__siffra">{antalAktiva}</span>
            <span className="statistik__etikett">Aktiva projekt</span>
          </div>
          <div className="statistik__kort glas">
            <span className="statistik__siffra">{antalPartners}</span>
            <span className="statistik__etikett">Strategiska partners</span>
          </div>
        </section>

        {/* Strategiskt skifte – inramning */}
        <section className="sektion skifte">
          <div className="skifte__text">
            <span className="hero__etikett" style={{ color: 'var(--cyan)' }}>
              Ett strategiskt skifte
            </span>
            <h2 className="sektion__rubrik">
              Vatten går från teknisk fråga till samhällsfråga
            </h2>
            <p className="prosa">
              Vatten kopplas allt mer till hela samhällssystem – klimat,
              hälsa, säkerhet, ekonomi, stadsutveckling, miljö och
              konkurrenskraft. Vatteninnovationsportföljen samlar stadens
              initiativ för att möta detta skifte genom innovation i
              samverkan.
            </p>
            <div className="skifte__knappar">
              <Link to="/uppdraget" className="knapp knapp--primär">
                Om uppdraget
              </Link>
              <Link to="/vision" className="knapp">
                Vattenpositiv stad 2035
              </Link>
            </div>
          </div>
        </section>

        {/* Trendkort */}
        <section className="sektion">
          <div className="sektion__huvud">
            <h2 className="sektion__rubrik">Trender</h2>
            <Link to="/trender" className="sektion__lank">
              Läs trendspaningen →
            </Link>
          </div>
          <div className="trendkort-rutnat">
            {TRENDER.map((trend) => (
              <Link
                key={trend}
                to={`/portfolj?trend=${encodeURIComponent(trend)}`}
                className="trendkort glas"
                style={{ '--trend-farg': TREND_FARGER[trend] }}
              >
                <span className="trendkort__rand" />
                <h3 className="trendkort__namn">{TREND_KORT[trend]}</h3>
                <p className="trendkort__fullnamn">{trend}</p>
                <span className="trendkort__antal">
                  {antalPerTrend(trend)} initiativ
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Senast uppdaterade */}
        <section className="sektion">
          <div className="sektion__huvud">
            <h2 className="sektion__rubrik">Senast tillagda</h2>
            <Link to="/portfolj" className="sektion__lank">
              Visa alla →
            </Link>
          </div>
          <div className="kort-rutnat">
            {senaste.map((i) => (
              <InitiativeCard key={i.id} initiativ={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
