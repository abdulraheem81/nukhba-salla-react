import { useEffect, useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface Parts {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function partsUntil(target: number): Parts {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    mins: Math.floor((diff / 60_000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Live countdown to `end` (ISO date). Renders `--` on the server to avoid a hydration mismatch. */
export function Countdown({ end }: { end: string }) {
  const { t } = useTranslation();
  const target = new Date(end).getTime();
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    if (Number.isNaN(target)) return;
    setParts(partsUntil(target));
    const id = window.setInterval(() => setParts(partsUntil(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (Number.isNaN(target)) return null;

  const units: [keyof Parts, string][] = [
    ['days', t('nukhba.countdown.days', 'Days')],
    ['hours', t('nukhba.countdown.hours', 'Hours')],
    ['mins', t('nukhba.countdown.minutes', 'Minutes')],
    ['secs', t('nukhba.countdown.seconds', 'Seconds')],
  ];

  return (
    <div className="nukhba-countdown" role="timer">
      {units.map(([key, label]) => (
        <div key={key} className="nukhba-countdown__unit">
          <span>{parts ? pad(parts[key]) : '--'}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
