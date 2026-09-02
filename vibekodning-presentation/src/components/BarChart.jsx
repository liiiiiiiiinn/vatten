// Enkel, beroendefri stapelvisualisering. items: [{label, value}]
export default function BarChart({ items, valueSuffix = '' }) {
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div className="bar-chart">
      {items.map((item) => (
        <div className="bar-row" key={item.label}>
          <div className="bar-row__label">{item.label}</div>
          <div className="bar-row__track">
            <div
              className="bar-row__fill"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
          <div className="bar-row__val">{item.value}{valueSuffix}</div>
        </div>
      ))}
    </div>
  );
}
