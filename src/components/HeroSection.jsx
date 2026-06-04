import WaveDivider from './WaveDivider'

// Hero-sektion med vatten-animation (rörliga SVG-vågor), huvudrubrik
// och portföljvision. Avslutas med en vågformad separator.
export default function HeroSection({ children }) {
  return (
    <section className="hero">
      {/* Animerade vågor i bakgrunden (CSS-animation) */}
      <div className="hero__vågor" aria-hidden="true">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            className="hero__våg hero__våg--1"
            fill="rgba(255,255,255,0.08)"
            d="M0,160 C320,240 640,80 960,160 C1280,240 1440,160 1440,160 L1440,320 L0,320 Z"
          />
          <path
            className="hero__våg hero__våg--2"
            fill="rgba(255,255,255,0.12)"
            d="M0,200 C360,120 720,260 1080,180 C1320,130 1440,200 1440,200 L1440,320 L0,320 Z"
          />
        </svg>
      </div>

      <div className="hero__innehåll">
        <span className="hero__etikett">Helsingborgs stad</span>
        <h1 className="hero__rubrik">Vatteninnovationsportfölj</h1>
        <p className="hero__underrubrik">
          En samlad vy över stadens vattenrelaterade innovationsinitiativ.
        </p>
        <p className="hero__vision">
          <span className="hero__vision-prick">●</span> Vattenpositiv stad
          2035
        </p>
        {children}
      </div>

      <WaveDivider farg="var(--bakgrund)" />
    </section>
  )
}
