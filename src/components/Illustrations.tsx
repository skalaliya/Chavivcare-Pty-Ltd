import type { ReactNode } from 'react';

interface IllustrationSlotProps {
  photoUrl?: string | null;
  alt: string;
  children: ReactNode;
  className?: string;
}

/** Shows an illustration until a real photo URL is set in siteConfig. */
export function IllustrationSlot({ photoUrl, alt, children, className = '' }: IllustrationSlotProps) {
  if (photoUrl) {
    return (
      <div className={`overflow-hidden rounded-[20px] ${className}`}>
        <img src={photoUrl} alt={alt} className="w-full h-full object-cover block" />
      </div>
    );
  }
  return <div className={className}>{children}</div>;
}

interface FigureProps {
  x: number;
  y: number;
  scale: number;
  color: string;
}

/** Raised-arm shoulders shared by every figure, drawn like the people in the logo. */
const ARMS_RIGHT = 'M-76 4 C-56 36 -30 50 0 50 C30 50 56 36 76 4 C79 -1 87 3 85 9 C74 44 46 70 42 104';
const ARMS_LEFT = 'C-46 70 -74 44 -85 9 C-87 3 -79 -1 -76 4 Z';

/** Standing person. (x, y) is the centre of the head; feet sit 215 units below. */
function StandingFigure({ x, y, scale, color }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
      <circle r="27" />
      <path
        d={`${ARMS_RIGHT} C40 140 38 175 34 206 C32 218 14 218 12 206 L4 142 C3 136 -3 136 -4 142 L-12 206 C-14 218 -32 218 -34 206 C-38 175 -40 140 -42 104 ${ARMS_LEFT}`}
      />
    </g>
  );
}

/** Wheelchair user. Same origin and ground line as StandingFigure. */
function WheelchairFigure({ x, y, scale, color }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g stroke="#491974" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-62 84 L-48 86 L-42 148 L48 148" />
        <path d="M48 148 L70 204 L96 204" />
      </g>
      <g fill={color}>
        <circle r="27" />
        <path d={`${ARMS_RIGHT} L38 138 L-36 138 L-42 104 ${ARMS_LEFT}`} />
      </g>
      <path
        d="M-16 126 L50 126 Q64 126 67 140 L79 188"
        stroke={color}
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="-8" cy="166" r="45" fill="#FFFBF5" stroke="#491974" strokeWidth="8" />
      <circle cx="-8" cy="166" r="28" fill="none" stroke="#491974" strokeWidth="2.5" />
      <circle cx="-8" cy="166" r="6" fill="#491974" />
    </g>
  );
}

function Star({ cx, cy, r, color = '#F2A137', className }: {
  cx: number;
  cy: number;
  r: number;
  color?: string;
  className?: string;
}) {
  const k = r * 0.16;
  return (
    <path
      className={className}
      fill={color}
      d={`M${cx} ${cy - r} Q${cx + k} ${cy - k} ${cx + r} ${cy} Q${cx + k} ${cy + k} ${cx} ${cy + r} Q${cx - k} ${cy + k} ${cx - r} ${cy} Q${cx - k} ${cy - k} ${cx} ${cy - r} Z`}
    />
  );
}

/** Home hero: the logo's ribbons opened up around people of different ages. */
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      role="img"
      aria-label="Illustration of four people with raised arms, including a wheelchair user and a child, encircled by purple, teal and gold ribbons"
      className="w-full h-auto block"
    >
      <defs>
        <linearGradient id="ribbonTeal" x1="120" y1="52" x2="92" y2="352" gradientUnits="userSpaceOnUse">
          <stop stopColor="#29A9B6" />
          <stop offset="1" stopColor="#028D98" />
        </linearGradient>
        <linearGradient id="ribbonGold" x1="124" y1="48" x2="548" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0.45" stopColor="#F2A137" />
          <stop offset="1" stopColor="#9A50A0" />
        </linearGradient>
        <linearGradient id="ribbonPurple" x1="60" y1="380" x2="545" y2="380" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5E268B" />
          <stop offset="1" stopColor="#9A50A0" />
        </linearGradient>
      </defs>

      <ellipse cx="290" cy="212" rx="226" ry="172" fill="#F4EDFA" />

      <g className="hero-ribbon">
        <path d="M120 52 C4 122 -12 262 92 352 C36 262 44 142 120 52 Z" fill="url(#ribbonTeal)" />
        <path d="M128 46 C264 -12 452 18 550 176 C440 52 274 16 128 46 Z" fill="url(#ribbonGold)" />
        <path
          d="M62 366 C160 418 300 396 400 376 C462 364 512 368 548 396 C506 382 462 386 410 398 C296 424 140 438 62 366 Z"
          fill="url(#ribbonPurple)"
        />
      </g>

      <StandingFigure x={290} y={126} scale={1.05} color="#5E268B" />
      <WheelchairFigure x={146} y={170} scale={0.85} color="#028D98" />
      <StandingFigure x={418} y={170} scale={0.84} color="#F2A137" />
      <StandingFigure x={500} y={240} scale={0.52} color="#491974" />

      <Star cx={196} cy={92} r={19} className="hero-star" />
      <Star cx={226} cy={64} r={10} color="#028D98" className="hero-star hero-star-delay-1" />
      <Star cx={392} cy={88} r={13} color="#5E268B" className="hero-star hero-star-delay-2" />
    </svg>
  );
}

/** About page: same figures, without the ribbons. */
export function CommunityIllustration() {
  return (
    <svg
      viewBox="0 0 520 340"
      fill="none"
      role="img"
      aria-label="Illustration of three people side by side with raised arms, one using a wheelchair"
      className="w-full h-auto block"
    >
      <rect width="520" height="340" rx="28" fill="#F4EDFA" />
      <ellipse cx="260" cy="296" rx="210" ry="14" fill="#E3D3F2" />
      <StandingFigure x={118} y={112} scale={0.85} color="#5E268B" />
      <WheelchairFigure x={256} y={128} scale={0.78} color="#028D98" />
      <StandingFigure x={402} y={120} scale={0.81} color="#F2A137" />
      <Star cx={190} cy={62} r={15} />
      <Star cx={326} cy={56} r={11} color="#5E268B" />
    </svg>
  );
}
