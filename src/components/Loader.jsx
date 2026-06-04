// Laddningsanimation med vatten-tema – en pulserande vågring.
export default function Loader({ text = 'Laddar …' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="loader__våg">
        <span />
        <span />
        <span />
      </div>
      <p className="loader__text">{text}</p>
    </div>
  )
}
