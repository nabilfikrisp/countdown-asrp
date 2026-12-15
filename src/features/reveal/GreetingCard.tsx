import type { CopyConfig } from '../../config/types';
import { interpolateCopy } from '../../config/interpolateCopy';

interface GreetingCardProps {
  copy: CopyConfig;
  animate?: boolean;
}

export function GreetingCard({ copy, animate = false }: GreetingCardProps) {
  return (
    <article className={`greeting-card ${animate ? 'animates-reveal' : ''}`} aria-labelledby="greeting-title">
      <span className="card-stamp" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path d="M10 1h4v7h7v4h-7v7h-4v-7H3V8h7z" />
          <path d="M17 16h3v3h-3zM4 3h3v3H4z" />
        </svg>
      </span>
      <div className="card-confetti" aria-hidden="true"><i /><i /><i /></div>
      <h1 id="greeting-title">{interpolateCopy(copy.heading, copy)}</h1>
      <p className="new-title">{copy.jobTitle}</p>
      <p className="greeting-kicker">hari yang ditunggu akhirnya tiba</p>
      <p className="greeting-message">{interpolateCopy(copy.congratulationsMessage, copy)}</p>
      <span className="card-signoff">dari kami, yang selalu dukung kamu</span>
    </article>
  );
}
