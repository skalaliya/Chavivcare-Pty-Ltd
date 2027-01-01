import { ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { AppLink } from '../router/RouterContext';

export function NotFoundPage() {
  usePageMeta({
    title: `Page not found | ${siteConfig.brandName}`,
    description: `We could not find that page on ${siteConfig.brandName}. Return home, explore our services or call ${siteConfig.phoneDisplay}.`,
  });

  return (
    <section aria-labelledby="not-found-heading" className="bg-[#FFFBF5] py-20 md:py-28">
      <div className="mx-auto max-w-[720px] px-5 sm:px-8">
        <p className="text-[1rem] font-semibold text-[#0B6B74]">Page not found</p>
        <h1
          id="not-found-heading"
          className="mt-2 text-[2.125rem] sm:text-[2.75rem] font-bold leading-[1.15] tracking-tight text-[#491974]"
        >
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-[1.1875rem] leading-[1.6] text-[#2A1140] max-w-[58ch]">
          The link may be out of date or the address may have been typed incorrectly. You can return to our home page, look at our services or give us a call.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <AppLink
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-semibold text-[1.0625rem] transition-colors whitespace-nowrap"
          >
            <span>Go to home page</span>
            <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </AppLink>

          <AppLink
            to="/services"
            className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full border-2 border-[#0B6B74] bg-white hover:bg-[#E6F5F6] text-[#0B6B74] font-semibold text-[1.0625rem] transition-colors whitespace-nowrap"
          >
            See our services
          </AppLink>

          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[#857399] bg-white hover:bg-[#F4EDFA] text-[#491974] font-semibold text-[1.0625rem] transition-colors whitespace-nowrap"
          >
            <Phone className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
