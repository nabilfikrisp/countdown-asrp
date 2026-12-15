import { useEffect, useRef, useState } from 'react';
import { loadRuntimeConfig } from '../config/loadRuntimeConfig';
import { DEFAULT_TIME_ZONE, SAMPLE_COPY } from '../config/defaults';
import { interpolateCopy } from '../config/interpolateCopy';
import { parseTarget } from '../config/validation';
import type { RuntimeConfig } from '../config/types';
import { Mascot } from '../components/Mascot';
import { EdgeStars } from '../components/decorations/EdgeStars';
import { CountdownDisplay } from '../features/countdown/CountdownDisplay';
import { useCountdown } from '../features/countdown/useCountdown';
import { Confetti } from '../features/reveal/Confetti';
import { GreetingCard } from '../features/reveal/GreetingCard';
import { RevealRibbon } from '../features/reveal/RevealRibbon';

export default function App() {
  const [runtime, setRuntime] = useState<RuntimeConfig | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const [playReveal, setPlayReveal] = useState(false);
  const watchedCountdown = useRef(false);
  const announcementSent = useRef(false);
  const revealPlayed = useRef(false);
  const hiddenDuringCountdown = useRef(false);
  const countdown = useCountdown(runtime?.countdown?.targetAt);
  const copy = runtime?.copy ?? SAMPLE_COPY;
  const remaining = countdown.remaining;
  const targetMs = parseTarget(runtime?.countdown?.targetAt);
  const revealed = Boolean(remaining?.isComplete);
  const finalTenSeconds = Boolean(remaining && remaining.totalSeconds <= 10 && !revealed);
  const activeRoll = countdown.changedUnit !== null && countdown.changedUnit !== 'seconds';

  useEffect(() => {
    let active = true;
    void loadRuntimeConfig().then((config) => {
      if (active) setRuntime(config);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') {
        hiddenDuringCountdown.current = true;
      } else if (targetMs === null || Date.now() < targetMs) {
        hiddenDuringCountdown.current = false;
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [targetMs]);

  useEffect(() => {
    if (!remaining) return;
    if (!remaining.isComplete) {
      watchedCountdown.current = true;
      return;
    }
    if (!announcementSent.current) {
      announcementSent.current = true;
      setAnnouncement(interpolateCopy(copy.heading, copy));
    }
    if (!revealPlayed.current) {
      revealPlayed.current = true;
      if (watchedCountdown.current && !hiddenDuringCountdown.current && document.visibilityState === 'visible') {
        setPlayReveal(true);
      }
    }
  }, [copy, remaining]);

  if (!runtime) {
    return <main className="page-shell"><div className="config-error" role="status">Menyiapkan kejutan…</div></main>;
  }
  if (!runtime.countdown) {
    return <main className="page-shell"><div className="config-error" role="alert"><span className="error-spark" aria-hidden="true">✳</span><h1>Waktunya belum diatur</h1><p>Tambahkan target tanggal dan zona waktu yang valid di <code>public/countdown.json</code>.</p></div></main>;
  }

  return (
    <main className={`page-shell ${revealed ? 'is-revealed' : ''} ${finalTenSeconds ? 'is-final-countdown' : ''} ${activeRoll ? 'is-rolling' : ''}`}>
      <EdgeStars />
      {finalTenSeconds && <RevealRibbon mode="unfurl" />}
      {playReveal && <RevealRibbon mode="sweep" />}
      {playReveal && <Confetti />}
      <section className={`party-layout ${revealed ? 'party-layout-revealed' : ''}`} aria-label={revealed ? 'Ucapan selamat' : 'Hitung mundur promosi'}>
        {!revealed && <div className="intro-copy">
          <span className="paper-tape" aria-hidden="true" />
          <h1>{interpolateCopy(copy.openingLine, copy)}</h1>
          <p className="intro-note">Ada sesuatu yang spesial menunggu di ujung hitungan ini.</p>
        </div>}
        <Mascot revealed={revealed} animate={playReveal} />
        {!revealed && <CountdownDisplay state={countdown} copy={copy} targetAt={runtime.countdown.targetAt} timeZone={runtime.countdown.timeZone || DEFAULT_TIME_ZONE} />}
        {revealed && <GreetingCard copy={copy} animate={playReveal} />}
      </section>
      <div className="screen-reader-only" aria-live="polite" aria-atomic="true">{announcement}</div>
    </main>
  );
}
