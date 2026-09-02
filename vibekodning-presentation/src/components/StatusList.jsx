import { useDataFile } from '../hooks/useDataFile.js';
import StatusPost from './StatusPost.jsx';
import Loader from './Loader.jsx';

// Visar alla poster från oppna_beslut.json kopplade till en given sida (pageId).
// pageId=null visar SAMTLIGA poster (används på rekommendationssidan).
export default function StatusList({ pageId = null, title = 'Öppna punkter för detta spår' }) {
  const { data, loading } = useDataFile('oppna_beslut');

  if (loading) return <Loader small />;
  if (!data) return null;

  const posts = pageId
    ? data.poster.filter((p) => p.koppladeSidor?.includes(pageId))
    : data.poster;

  if (posts.length === 0) return null;

  return (
    <section className="status-list">
      <h3 className="status-list__title">{title}</h3>
      <div className="status-list__grid">
        {posts.map((post) => (
          <StatusPost key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
