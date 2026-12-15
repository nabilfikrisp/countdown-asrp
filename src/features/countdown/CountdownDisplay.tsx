import type { CopyConfig, TimeUnit } from '../../config/types';
import type { CountdownState } from './useCountdown';
import { FlipUnit } from './FlipUnit';

const units: TimeUnit[] = ['days', 'hours', 'minutes', 'seconds'];

interface CountdownDisplayProps {
  state: CountdownState;
  copy: CopyConfig;
  targetAt: string;
  timeZone: string;
}

function formatTarget(targetMs: number, timeZone: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone,
    dateStyle: 'long',
    timeStyle: 'short',
    hour12: false,
  }).format(targetMs);
}

export function CountdownDisplay({ state, copy, targetAt, timeZone }: CountdownDisplayProps) {
  const { remaining, changedUnit } = state;
  if (!remaining) {
    return <div className="config-error compact" role="alert"><h2>Tanggal belum valid</h2><p>Gunakan waktu ISO 8601 dengan offset, misalnya <code>2030-01-01T12:00:00+07:00</code>.</p></div>;
  }

  const targetMs = Date.parse(targetAt);
  return (
    <div className="countdown-area">
      <div className="timer-grid" role="timer" aria-label="Sisa waktu menuju promosi">
        {units.map((unit, index) => (
          <span className="timer-cell" key={unit}>
            {index > 0 && <span className="timer-colon" aria-hidden="true">:</span>}
            <FlipUnit
              unit={unit}
              value={remaining[unit]}
              label={copy.timeUnits[unit]}
              index={index}
              activeAccent={changedUnit === unit}
              secondsFocus={remaining.totalSeconds <= 10}
            />
          </span>
        ))}
      </div>
      {changedUnit && changedUnit !== 'seconds' && <span key={`${changedUnit}-${remaining.totalSeconds}`} className={`rollover-accent to-${changedUnit}`} aria-hidden="true" />}
      <p className="target-date"><span className="date-pin" aria-hidden="true" /> Mulai resmi <time dateTime={targetAt}>{formatTarget(targetMs, timeZone)}</time> <span>({timeZone})</span></p>
    </div>
  );
}
