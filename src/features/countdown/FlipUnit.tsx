import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { TimeUnit } from '../../config/types';
import { PixelDigit } from './PixelDigit';

interface FlipUnitProps {
  unit: TimeUnit;
  value: number;
  label: string;
  index: number;
  activeAccent: boolean;
  secondsFocus: boolean;
}

export function FlipUnit({ unit, value, label, index, activeAccent, secondsFocus }: FlipUnitProps) {
  const [flipping, setFlipping] = useState(false);
  const oldValue = useRef(value);

  useEffect(() => {
    if (oldValue.current === value) return;
    oldValue.current = value;
    setFlipping(true);
    const timeout = window.setTimeout(() => setFlipping(false), 240);
    return () => window.clearTimeout(timeout);
  }, [value]);

  const style = { '--deal-index': index } as CSSProperties;
  const displayValue = String(value).padStart(unit === 'days' ? 1 : 2, '0');
  const digitStyle = { '--digit-count': displayValue.length } as CSSProperties;
  return (
    <div
      className={`time-unit unit-${unit} ${flipping ? 'is-flipping' : ''} ${activeAccent ? 'has-accent' : ''} ${secondsFocus && unit === 'seconds' ? 'seconds-focus' : ''}`}
      style={style}
      aria-label={`${value} ${label}`}
    >
      <div className="digit-card" aria-hidden="true">
        <span className="digit-value" style={digitStyle}>
          {displayValue.split('').map((digit, digitIndex) => <PixelDigit key={`${digit}-${digitIndex}`} value={digit} />)}
        </span>
        <span className="fold-line" />
      </div>
      <span className="unit-label" aria-hidden="true">{label}</span>
    </div>
  );
}
