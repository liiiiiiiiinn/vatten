// items: [{value, unit, desc}]
export default function StatTiles({ items }) {
  return (
    <div className="stat-tile-grid">
      {items.map((item, i) => (
        <div className="card stat-tile" key={i}>
          <div>
            <span className="stat-tile__value">{item.varde}</span>
            {item.enhet && <span className="stat-tile__unit">{item.enhet}</span>}
          </div>
          <div className="stat-tile__desc">{item.beskrivning}</div>
        </div>
      ))}
    </div>
  );
}
