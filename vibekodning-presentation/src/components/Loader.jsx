export default function Loader({ small = false }) {
  return <div className="loader" style={small ? { padding: 16 } : undefined}>Laddar…</div>;
}
