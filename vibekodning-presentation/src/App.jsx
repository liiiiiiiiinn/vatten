import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Lagesbild from './pages/Lagesbild.jsx';
import MojligheterRisker from './pages/MojligheterRisker.jsx';
import Livscykel from './pages/Livscykel.jsx';
import TeknikSupport from './pages/TeknikSupport.jsx';
import Rekommendation from './pages/Rekommendation.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lagesbild" element={<Lagesbild />} />
          <Route path="/mojligheter-risker" element={<MojligheterRisker />} />
          <Route path="/livscykel" element={<Livscykel />} />
          <Route path="/teknik-support" element={<TeknikSupport />} />
          <Route path="/rekommendation" element={<Rekommendation />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
