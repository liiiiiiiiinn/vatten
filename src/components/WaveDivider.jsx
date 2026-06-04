// SVG-vågform som används som separator mellan sektioner.
// `flip` vänder vågen upp och ner, `farg` styr fyllnadsfärgen.
export default function WaveDivider({ farg = '#ffffff', flip = false }) {
  return (
    <div
      className={`wave-divider ${flip ? 'wave-divider--flip' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill={farg}
          d="M0,64 C240,112 480,16 720,40 C960,64 1200,120 1440,72 L1440,120 L0,120 Z"
        />
      </svg>
    </div>
  )
}
