import { Phone, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { AppLink } from '../router/RouterContext';

export function ClosingCtaBand() {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative overflow-hidden bg-[#2E1050] text-white"
    >
      {/* Signature upward ribbon curve (used only in Hero and this closing CTA band) */}
      <svg
        viewBox="0 0 1440 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="chavivCtaRibbon" x1="0" y1="320" x2="1440" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9A50A0" stopOpacity="0.45" />
            <stop offset="52%" stopColor="#028D98" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F2A137" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          d="M-60 330 C280 355, 580 265, 890 175 C1120 108, 1290 54, 1500 18"
          stroke="url(#chavivCtaRibbon)"
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        {/* Four-point warm gold stars */}
        <path
          d="M1190 66 Q1193 74 1201 77 Q1193 80 1190 88 Q1187 80 1179 77 Q1187 74 1190 66 Z"
          fill="#F2A137"
          fillOpacity="0.85"
        />
        <path
          d="M1310 116 Q1312 122 1318 124 Q1312 126 1310 132 Q1308 126 1302 124 Q1308 122 1310 116 Z"
          fill="#F2A137"
          fillOpacity="0.7"
        />
        <path
          d="M158 76 Q160 82 166 84 Q160 86 158 92 Q156 86 150 84 Q156 82 158 76 Z"
          fill="#F2A137"
          fillOpacity="0.65"
        />
      </svg>

      <div className="relative mx-auto max-w-[1120px] px-5 sm:px-8 py-16 md:py-20">
        <div className="max-w-[68ch]">
          <h2
            id="closing-cta-heading"
            className="text-[1.875rem] sm:text-[2.25rem] font-bold leading-[1.2] tracking-tight text-white"
          >
            Let&apos;s talk about what you need.
          </h2>
          <p className="mt-4 text-[1.125rem] leading-[1.6] text-[#EDE6F5]">
            Call us for a calm, plain conversation about the support you are looking for. You can also send us a note on our contact page.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.phoneHref}
              className="focus-on-dark inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#F2A137] hover:bg-[#E2932A] text-[#2A1140] font-semibold text-[1.0625rem] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>

            <AppLink
              to="/contact"
              className="focus-on-dark inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full border-2 border-white/80 hover:bg-white/10 text-white font-semibold text-[1.0625rem] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Go to contact page</span>
              <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
