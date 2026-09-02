import { useEffect, useState } from 'react';
import { loadDataFile } from '../data/loadData.js';

// Laddar en enskild datafil vid behov. Returnerar {data, loading, error}.
export function useDataFile(name) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    loadDataFile(name)
      .then((d) => {
        if (!cancelled) {
          setData(d);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [name]);

  return { data, loading, error };
}

// Laddar flera datafiler parallellt.
export function useDataFiles(names) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const key = names.join('|');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all(names.map((n) => loadDataFile(n)))
      .then((results) => {
        if (!cancelled) {
          const obj = {};
          names.forEach((n, i) => {
            obj[n] = results[i];
          });
          setData(obj);
          setLoading(false);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { data, loading, error };
}
