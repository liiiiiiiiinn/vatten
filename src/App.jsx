import { HashRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Header from './components/Header'
import Footer from './components/Footer'
import InitiativeModal from './components/InitiativeModal'
import InitiativeForm from './components/InitiativeForm'
import AdminPanel from './components/AdminPanel'
import Home from './pages/Home'
import Uppdraget from './pages/Uppdraget'
import Trends from './pages/Trends'
import Portfolio from './pages/Portfolio'
import Matrix from './pages/Matrix'
import Vision from './pages/Vision'
import Partnerships from './pages/Partnerships'

// Rot-komponent. HashRouter används så att appen fungerar utan
// serverkonfiguration på GitHub Pages och Netlify.
export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <div className="app">
          <Header />
          <main className="app__main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/uppdraget" element={<Uppdraget />} />
              <Route path="/trender" element={<Trends />} />
              <Route path="/portfolj" element={<Portfolio />} />
              <Route path="/matris" element={<Matrix />} />
              <Route path="/vision" element={<Vision />} />
              <Route path="/partnerskap" element={<Partnerships />} />
            </Routes>
          </main>
          <Footer />

          {/* Globala overlays som kan öppnas från valfri vy */}
          <InitiativeModal />
          <InitiativeForm />
          <AdminPanel />
        </div>
      </HashRouter>
    </AppProvider>
  )
}
