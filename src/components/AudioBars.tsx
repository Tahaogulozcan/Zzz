import { useEffect, useState } from 'react';
import { ambientAudio } from '../lib/ambientAudio';

interface AudioBarsProps {
  active: boolean;
  barCount?: number;
}

export function AudioBars({ active, barCount = 12 }: AudioBarsProps) {
  const [levels, setLevels] = useState<number[]>(() => new Array(barCount).fill(0.14));

  useEffect(() => {
    if (!active) {
      setLevels(new Array(barCount).fill(0.14));
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setLevels(new Array(barCount).fill(0.45));
      return;
    }

    let rafId = 0;
    const tick = () => {
      setLevels(ambientAudio.getFrequencyBars(barCount));
      rafId = window.requestAnimationFrame(tick);
    };
    tick();

    return () => window.cancelAnimationFrame(rafId);
  }, [active, barCount]);

  return (
    <div className="flex h-6 items-end gap-1" aria-hidden="true">
      {levels.map((level, index) => (
        <span
          key={index}
          className={`w-1 rounded-xs transition-colors duration-200 ${
            active ? 'bg-rose-500/85' : 'bg-zinc-700/70'
          }`}
          style={{
            height: `${Math.round(Math.max(15, level * 100))}%`,
          }}
        />
      ))}
    </div>
  );
}
