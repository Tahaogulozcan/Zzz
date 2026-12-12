import { useEffect, useRef, useState } from 'react';

export type SceneMode = 'noir' | 'crimson';

interface ShadowBackdropProps {
  mode: SceneMode;
  audioActive: boolean;
}

interface Streak {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
}

interface Ember {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

export function ShadowBackdrop({ mode, audioActive }: ShadowBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handlePointerMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 20;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      setOffset({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const streaks: Streak[] = Array.from({ length: 36 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 50 + Math.random() * 90,
      speed: 2.0 + Math.random() * 3.0,
      opacity: 0.035 + Math.random() * 0.075,
    }));

    const embers: Ember[] = Array.from({ length: 38 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -(0.22 + Math.random() * 0.52),
      alpha: 0.12 + Math.random() * 0.35,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mode === 'noir') {
        ctx.strokeStyle = 'rgba(228, 228, 231, 0.15)';
        ctx.lineWidth = 1;
        for (const s of streaks) {
          ctx.globalAlpha = s.opacity;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.len * 0.12, s.y + s.len);
          ctx.stroke();

          if (!reducedMotion) {
            s.y += s.speed;
            s.x -= s.speed * 0.12;
            if (s.y > height + 40) {
              s.y = -s.len;
              s.x = Math.random() * (width + 120);
            }
          }
        }
      }

      for (const e of embers) {
        ctx.globalAlpha = audioActive ? Math.min(0.7, e.alpha * 1.5) : e.alpha;
        ctx.fillStyle = mode === 'crimson' ? '#f43f5e' : '#dc2626';
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();

        if (!reducedMotion) {
          e.x += e.vx;
          e.y += e.vy;
          if (e.y < -12) {
            e.y = height + 12;
            e.x = Math.random() * width;
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, [mode, audioActive]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050505]" aria-hidden="true">
      {/* Original Neo-Noir Architectural & Eclipse Silhouette Backdrop */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ease-out ${
          mode === 'noir' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate3d(${offset.x * -0.45}px, ${offset.y * -0.45}px, 0) scale(1.04)`,
          transition: 'opacity 500ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms ease-out',
        }}
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e0e12" />
              <stop offset="55%" stopColor="#08080a" />
              <stop offset="100%" stopColor="#040405" />
            </linearGradient>
            <radialGradient id="eclipseRing" cx="50%" cy="38%" r="36%">
              <stop offset="0%" stopColor="#e11d48" stopOpacity={audioActive ? '0.24' : '0.14'} />
              <stop offset="52%" stopColor="#881337" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="beamLight" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#3f3f46" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#nightSky)" />
          <rect width="1440" height="900" fill="url(#eclipseRing)" />

          {/* Subtle dark eclipse halo centered behind headline */}
          <circle cx="720" cy="360" r="230" fill="none" stroke="#ef4444" strokeOpacity="0.16" strokeWidth="1.5" />
          <circle cx="720" cy="360" r="295" fill="none" stroke="#3f3f46" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="6 10" />

          {/* Dramatic diagonal light shafts */}
          <polygon points="180,0 420,0 240,900 0,900" fill="url(#beamLight)" />
          <polygon points="1040,0 1280,0 1120,900 880,900" fill="url(#beamLight)" opacity="0.65" />

          {/* Original Dark Noir Brutalist Skyline & Rooftop Horizon */}
          <g fill="#0c0c0f" stroke="#27272a" strokeOpacity="0.4" strokeWidth="1">
            <rect x="-10" y="540" width="140" height="370" />
            <rect x="115" y="470" width="110" height="440" />
            <rect x="210" y="590" width="130" height="320" />
            <polygon points="325,620 430,520 475,520 475,910 325,910" />
            <rect x="975" y="535" width="120" height="375" />
            <polygon points="1080,480 1185,480 1230,545 1230,910 1080,910" />
            <rect x="1215" y="425" width="115" height="485" />
            <rect x="1315" y="510" width="145" height="400" />
          </g>

          {/* Subtle glowing architectural spire accents */}
          <line x1="170" y1="395" x2="170" y2="470" stroke="#52525b" strokeWidth="1.5" opacity="0.45" />
          <line x1="1272" y1="340" x2="1272" y2="425" stroke="#52525b" strokeWidth="1.5" opacity="0.45" />
          <circle cx="170" cy="395" r="2.2" fill="#f43f5e" opacity="0.6" />
          <circle cx="1272" cy="340" r="2.2" fill="#f43f5e" opacity="0.6" />

          {/* Lone hooded silhouette standing on foreground dark ledge */}
          <g transform="translate(658, 565)" opacity="0.58">
            <path d="M62 18 C82 18, 92 38, 86 64 L112 118 L124 335 L0 335 L14 118 L38 64 C32 38, 42 18, 62 18 Z" fill="#070709" stroke="#3f3f46" strokeOpacity="0.45" strokeWidth="1.5" />
            <path d="M44 58 Q62 72 80 58" stroke="#71717a" strokeOpacity="0.35" strokeWidth="1.5" fill="none" />
          </g>
        </svg>
      </div>

      {/* Crimson Fog Minimal Mode */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          mode === 'crimson' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(225, 29, 72, 0.2) 0%, rgba(136, 19, 55, 0.06) 32%, rgba(5, 5, 5, 1) 68%)',
        }}
      />

      {/* Atmospheric Canvas: Rain & Rising Crimson Embers */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Measured contrast scrim ensuring crisp text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(5,5,5,0.22) 0%, rgba(5,5,5,0.68) 68%, rgba(5,5,5,0.96) 100%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050505] via-[#050505]/85 to-transparent" />
    </div>
  );
}
