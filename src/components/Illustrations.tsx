import React from 'react';

interface IllustrationSlotProps {
  photoUrl?: string | null;
  alt: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps each flat SVG illustration so it can easily be swapped for a real
 * photograph later by setting the corresponding photoUrl in siteConfig.
 */
export function IllustrationSlot({
  photoUrl,
  alt,
  children,
  className = '',
}: IllustrationSlotProps) {
  if (photoUrl) {
    return (
      <div className={`overflow-hidden rounded-[20px] ${className}`}>
        <img
          src={photoUrl}
          alt={alt}
          className="w-full h-full object-cover block"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return <div className={className}>{children}</div>;
}

/**
 * Four-point star helper path centred at (cx, cy) with radius r.
 */
function FourPointStar({
  cx,
  cy,
  r,
  className = '',
}: {
  cx: number;
  cy: number;
  r: number;
  className?: string;
}) {
  const inner = r * 0.28;
  const d = [
    `M ${cx} ${cy - r}`,
    `Q ${cx + inner * 0.35} ${cy - inner * 0.35} ${cx + r} ${cy}`,
    `Q ${cx + inner * 0.35} ${cy + inner * 0.35} ${cx} ${cy + r}`,
    `Q ${cx - inner * 0.35} ${cy + inner * 0.35} ${cx - r} ${cy}`,
    `Q ${cx - inner * 0.35} ${cy - inner * 0.35} ${cx} ${cy - r}`,
    'Z',
  ].join(' ');

  return <path d={d} fill="#F2A137" className={className} />;
}

/**
 * Hero illustration in the logo's flat style:
 * Simplified figures of different ages (including a wheelchair user) with
 * raised and linked arms in purple, teal and gold, surrounded by the single
 * signature upward ribbon curve and warm gold four-point stars.
 */
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 560 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of people of different ages, including a wheelchair user, with raised and linked arms surrounded by a flowing purple and teal ribbon and warm gold stars"
      className="w-full h-auto block"
    >
      <defs>
        <linearGradient id="chavivHeroRibbon" x1="32" y1="380" x2="528" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5E268B" />
          <stop offset="48%" stopColor="#9A50A0" />
          <stop offset="100%" stopColor="#028D98" />
        </linearGradient>
        <linearGradient id="chavivHeroRibbonSoft" x1="70" y1="395" x2="510" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#028D98" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#9A50A0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F2A137" stopOpacity="0.32" />
        </linearGradient>
      </defs>

      {/* Soft calm organic background shapes */}
      <circle cx="290" cy="224" r="176" fill="#F4EDFA" />
      <circle cx="152" cy="290" r="88" fill="#E6F5F6" />
      <ellipse cx="280" cy="366" rx="206" ry="18" fill="#EDE4F7" />

      {/* Subtle companion arc behind figures */}
      <path
        d="M58 340 C128 388, 250 382, 344 300 C424 230, 468 158, 514 96"
        stroke="url(#chavivHeroRibbonSoft)"
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
      />

      {/* Signature upward flowing ribbon curve (animates smoothly on load unless reduced motion) */}
      <path
        d="M36 330 C112 396, 256 392, 358 302 C442 228, 474 134, 524 62"
        stroke="url(#chavivHeroRibbon)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
        className="hero-ribbon-path"
      />

      {/* FIGURE 1 (Left): Wheelchair user in Logo Teal (#028D98) & Deep Violet (#491974) */}
      <g>
        {/* Wheelchair frame and wheel */}
        <circle cx="144" cy="316" r="38" stroke="#491974" strokeWidth="8" fill="#FFFBF5" />
        <circle cx="144" cy="316" r="24" stroke="#028D98" strokeWidth="3.5" fill="none" />
        <circle cx="144" cy="316" r="6" fill="#491974" />
        {/* Front caster wheel & footrest */}
        <path
          d="M180 318 L200 318 L206 340"
          stroke="#491974"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="206" cy="347" r="7" fill="#491974" />
        {/* Backrest */}
        <path
          d="M126 242 L134 294 L178 294"
          stroke="#491974"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Person head */}
        <circle cx="152" cy="198" r="21" fill="#028D98" />
        {/* Seated torso & leg */}
        <path
          d="M144 226 C138 248, 138 274, 146 286 L184 286 C192 286, 198 292, 200 302 L204 328"
          stroke="#028D98"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Left arm raised upward */}
        <path
          d="M144 236 C122 214, 108 184, 114 152"
          stroke="#028D98"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Right arm reaching out to link with centre figure */}
        <path
          d="M162 238 C186 234, 208 220, 224 202"
          stroke="#028D98"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </g>

      {/* FIGURE 2 (Centre): Tall figure in Royal Purple (#5E268B) with arms lifted */}
      <g>
        {/* Head */}
        <circle cx="272" cy="146" r="24" fill="#5E268B" />
        {/* Torso */}
        <path
          d="M272 180 C252 218, 248 266, 252 346"
          stroke="#5E268B"
          strokeWidth="24"
          strokeLinecap="round"
        />
        <path
          d="M274 182 C292 220, 294 268, 292 346"
          stroke="#5E268B"
          strokeWidth="24"
          strokeLinecap="round"
        />
        {/* Graceful waist fill */}
        <path
          d="M250 184 Q272 174 294 184 L298 272 Q272 280 246 272 Z"
          fill="#5E268B"
        />
        {/* Left arm linking with wheelchair user and lifting */}
        <path
          d="M254 196 C236 184, 226 196, 218 206"
          stroke="#5E268B"
          strokeWidth="15"
          strokeLinecap="round"
        />
        {/* Raised upward arc arm (left-top) */}
        <path
          d="M256 188 C236 154, 226 116, 238 82"
          stroke="#5E268B"
          strokeWidth="15"
          strokeLinecap="round"
        />
        {/* Right arm raised upward and linking toward older figure */}
        <path
          d="M290 192 C314 166, 330 132, 332 98"
          stroke="#5E268B"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M292 204 C312 210, 326 206, 342 196"
          stroke="#5E268B"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </g>

      {/* FIGURE 3 (Right-centre): Older adult in Warm Gold (#F2A137) */}
      <g>
        {/* Head with subtle silver-warm hair band */}
        <circle cx="384" cy="176" r="21" fill="#F2A137" />
        <path
          d="M366 168 C372 154, 396 154, 402 168"
          stroke="#FFFBF5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Torso & legs */}
        <path
          d="M368 208 Q384 200 400 208 L406 286 Q384 294 362 286 Z"
          fill="#F2A137"
        />
        <path
          d="M372 280 L368 346"
          stroke="#F2A137"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M396 280 L402 346"
          stroke="#F2A137"
          strokeWidth="18"
          strokeLinecap="round"
        />
        {/* Left arm linked warmly with centre figure */}
        <path
          d="M368 214 C354 208, 348 202, 340 196"
          stroke="#F2A137"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Right arm lifted warmly */}
        <path
          d="M400 214 C424 196, 442 168, 446 138"
          stroke="#F2A137"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </g>

      {/* FIGURE 4 (Far right): Younger person in Deep Violet (#491974) */}
      <g>
        <circle cx="464" cy="236" r="16" fill="#491974" />
        <path
          d="M452 260 Q464 254 476 260 L480 310 Q464 316 448 310 Z"
          fill="#491974"
        />
        <path
          d="M456 306 L454 348"
          stroke="#491974"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M472 306 L476 348"
          stroke="#491974"
          strokeWidth="13"
          strokeLinecap="round"
        />
        {/* Arm lifted toward the star */}
        <path
          d="M474 266 C492 252, 502 232, 504 208"
          stroke="#491974"
          strokeWidth="11"
          strokeLinecap="round"
        />
        {/* Arm linked toward older adult */}
        <path
          d="M454 266 C438 260, 426 248, 418 236"
          stroke="#491974"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>

      {/* Warm gold four-point stars */}
      <FourPointStar cx={172} cy={104} r={16} className="hero-star hero-star-delay-1" />
      <FourPointStar cx={352} cy={70} r={12} className="hero-star hero-star-delay-2" />
      <FourPointStar cx={496} cy={156} r={14} className="hero-star hero-star-delay-3" />
    </svg>
  );
}

/**
 * Companion flat SVG illustration for the About page.
 * Intentionally omits the signature ribbon curve (reserved strictly for Hero & Closing CTA).
 */
export function CommunityIllustration() {
  return (
    <svg
      viewBox="0 0 520 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of three people, including a wheelchair user, linked together in partnership beneath warm gold stars"
      className="w-full h-auto block"
    >
      {/* Calm geometric backdrop */}
      <rect x="20" y="24" width="480" height="292" rx="28" fill="#F4EDFA" />
      <circle cx="152" cy="186" r="102" fill="#E6F5F6" />
      <circle cx="378" cy="148" r="88" fill="#FFFBF5" fillOpacity="0.8" />
      <ellipse cx="260" cy="284" rx="184" ry="14" fill="#E5D7F3" />

      {/* Left figure: Royal Purple */}
      <g>
        <circle cx="158" cy="128" r="21" fill="#5E268B" />
        <path
          d="M142 158 Q158 150 174 158 L180 230 Q158 238 136 230 Z"
          fill="#5E268B"
        />
        <path d="M146 224 L144 278" stroke="#5E268B" strokeWidth="16" strokeLinecap="round" />
        <path d="M170 224 L172 278" stroke="#5E268B" strokeWidth="16" strokeLinecap="round" />
        {/* Raised arm */}
        <path d="M142 164 C118 148, 108 122, 114 96" stroke="#5E268B" strokeWidth="13" strokeLinecap="round" />
        {/* Linked arm */}
        <path d="M176 168 C196 176, 212 182, 228 176" stroke="#5E268B" strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* Centre figure: Wheelchair user in Logo Teal */}
      <g>
        <circle cx="262" cy="242" r="34" stroke="#491974" strokeWidth="7" fill="#FFFBF5" />
        <circle cx="262" cy="242" r="21" stroke="#028D98" strokeWidth="3" fill="none" />
        <circle cx="262" cy="242" r="5" fill="#491974" />
        <path
          d="M294 244 L310 244 L315 264"
          stroke="#491974"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="315" cy="270" r="6" fill="#491974" />
        <circle cx="268" cy="142" r="20" fill="#028D98" />
        <path
          d="M262 168 C256 186, 256 208, 264 218 L296 218 C304 218, 308 224, 310 232 L313 254"
          stroke="#028D98"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Arms linked on both sides */}
        <path d="M256 174 C244 178, 236 178, 226 176" stroke="#028D98" strokeWidth="13" strokeLinecap="round" />
        <path d="M278 174 C298 168, 316 158, 330 144" stroke="#028D98" strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* Right figure: Warm Gold */}
      <g>
        <circle cx="378" cy="126" r="21" fill="#F2A137" />
        <path
          d="M362 156 Q378 148 394 156 L400 230 Q378 238 356 230 Z"
          fill="#F2A137"
        />
        <path d="M366 224 L364 278" stroke="#F2A137" strokeWidth="16" strokeLinecap="round" />
        <path d="M390 224 L394 278" stroke="#F2A137" strokeWidth="16" strokeLinecap="round" />
        {/* Linked arm */}
        <path d="M362 164 C348 160, 338 152, 328 144" stroke="#F2A137" strokeWidth="13" strokeLinecap="round" />
        {/* Raised arm */}
        <path d="M394 162 C416 144, 428 118, 428 92" stroke="#F2A137" strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* Four-point gold stars */}
      <FourPointStar cx={216} cy={82} r={14} />
      <FourPointStar cx={326} cy={74} r={11} />
    </svg>
  );
}
