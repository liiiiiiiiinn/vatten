import { Link } from 'react-router-dom';

const STEPS = [
  { to: '/lagesbild', label: 'Lägesbild' },
  { to: '/mojligheter-risker', label: 'Möjligheter & risker' },
  { to: '/livscykel', label: 'Livscykel' },
  { to: '/teknik-support', label: 'Teknik & support' },
  { to: '/rekommendation', label: 'Rekommendation' },
];

// currentStep: 1-5
export default function ProgressIndicator({ currentStep }) {
  return (
    <div className="progress-track" aria-label="Progression genom underlaget">
      {STEPS.map((step, i) => {
        const num = i + 1;
        const state = num < currentStep ? 'done' : num === currentStep ? 'current' : 'upcoming';
        return (
          <div key={step.to} style={{ display: 'contents' }}>
            {i > 0 && <div className={`progress-line${num <= currentStep ? ' progress-line--done' : ''}`} />}
            <Link to={step.to} className={`progress-step progress-step--${state}`}>
              <span className="progress-step__dot">{num}</span>
              <span className="progress-step__label">{step.label}</span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
