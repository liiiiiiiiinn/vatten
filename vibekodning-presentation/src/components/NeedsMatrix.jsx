import { useState } from 'react';

const KODER = ['SBF', 'AMF', 'SFF', 'VOF', 'SLF'];

export default function NeedsMatrix({ rader }) {
  const [sortByCount, setSortByCount] = useState(true);

  const rows = sortByCount
    ? [...rader].sort((a, b) => parseInt(b.antal) - parseInt(a.antal))
    : rader;

  return (
    <div>
      <div className="filter-bar">
        <button
          className={`filter-chip${sortByCount ? ' filter-chip--active' : ''}`}
          onClick={() => setSortByCount(true)}
        >
          Sortera: flest förvaltningar först
        </button>
        <button
          className={`filter-chip${!sortByCount ? ' filter-chip--active' : ''}`}
          onClick={() => setSortByCount(false)}
        >
          Ursprunglig ordning
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Behov</th>
              {KODER.map((k) => <th key={k} className="center">{k}</th>)}
              <th className="center">Antal</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.behov}>
                <td>{row.behov}</td>
                {KODER.map((k) => (
                  <td key={k} className="center">{row[k] ? '✓' : ''}</td>
                ))}
                <td className="center"><strong>{row.antal}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
