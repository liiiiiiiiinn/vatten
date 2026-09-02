import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Start' },
  { to: '/lagesbild', label: '1. Lägesbild' },
  { to: '/mojligheter-risker', label: '2. Möjligheter & risker' },
  { to: '/livscykel', label: '3. Livscykel' },
  { to: '/teknik-support', label: '4. Teknik & support' },
  { to: '/rekommendation', label: '5. Rekommendation' },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="site-header__title">
          AI-genererad apputveckling <span>· Helsingborgs stad</span>
        </NavLink>
        <nav className="site-header__nav">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                'site-header__link' + (isActive ? ' site-header__link--active' : '')
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
