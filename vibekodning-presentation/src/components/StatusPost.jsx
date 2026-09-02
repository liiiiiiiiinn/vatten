// Renderar en post från oppna_beslut.json konsekvent, oavsett var på sajten den visas.
// typ: "öppet_beslut" | "väntar_på_input" | "preliminär"
export default function StatusPost({ post, compact = false }) {
  const cfg = STATUS_CONFIG[post.typ] ?? STATUS_CONFIG['öppet_beslut'];

  return (
    <div className={`status-post status-post--${cfg.modifier}`}>
      <div className="status-post__header">
        <span className="status-post__icon" aria-hidden="true">{cfg.icon}</span>
        <span className="status-post__label">{cfg.label}</span>
        {post.allvarlighet && (
          <span className="status-post__severity">Allvarlighet: {post.allvarlighet}</span>
        )}
      </div>
      <h4 className="status-post__title">{post.titel}</h4>
      {!compact && post.beskrivning && (
        <p className="status-post__desc">{post.beskrivning}</p>
      )}
      {!compact && post.konsekvenser && post.konsekvenser.length > 0 && (
        <div className="status-post__block">
          <strong>Konsekvenser:</strong>
          <ul>
            {post.konsekvenser.map((k, i) => (
              <li key={i}>{k}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="status-post__meta">
        {post.status_text && <span>{post.status_text}</span>}
        {post.deadline && <span>Deadline: {post.deadline}</span>}
        {post.ägare && <span>Ägare: {post.ägare}</span>}
      </div>
    </div>
  );
}

export const STATUS_CONFIG = {
  öppet_beslut: {
    modifier: 'oppet',
    icon: '⚠️',
    label: 'Öppet beslut',
  },
  väntar_på_input: {
    modifier: 'vantar',
    icon: '—',
    label: 'Här väntar vi på svar',
  },
  preliminär: {
    modifier: 'preliminar',
    icon: 'ℹ️',
    label: 'Preliminär bedömning, ej mätning',
  },
};
