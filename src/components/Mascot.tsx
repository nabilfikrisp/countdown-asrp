import { useEffect, useRef, useState } from 'react';
import countdownMascot from '../../assets/office-worker-mascot.png';
import countdownIdle from '../../assets/office-worker-mascot-idle.png';
import revealMascot from '../../assets/office-worker-mascot-reveal.png';
import revealIdle from '../../assets/office-worker-mascot-reveal-idle.png';
import './mascot.css';

interface MascotProps {
  revealed: boolean;
  animate?: boolean;
}

export function Mascot({ revealed, animate = false }: MascotProps) {
  const art = useRef<HTMLDivElement>(null);
  const [loadedSheet, setLoadedSheet] = useState<string>();
  const sheet = revealed ? revealIdle : countdownIdle;

  useEffect(() => {
    const element = art.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    let inView = false;
    const syncVisibility = () => {
      element.dataset.idleVisible = String(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      syncVisibility();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  return (
    <div
      className={`mascot-wrap ${revealed && animate ? 'mascot-revealed' : ''}`}
      data-phase={revealed ? 'reveal' : 'countdown'}
      aria-hidden="true"
    >
      <div ref={art} className="mascot-art" data-idle-ready={loadedSheet === sheet}>
        <img className="mascot-still" src={revealed ? revealMascot : countdownMascot} alt="" />
        <div className="mascot-idle-window">
          <img key={sheet} className="mascot-idle-sheet" src={sheet} alt="" onLoad={() => setLoadedSheet(sheet)} />
        </div>
      </div>
    </div>
  );
}
