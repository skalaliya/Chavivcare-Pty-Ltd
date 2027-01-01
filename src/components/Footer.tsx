import { Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { AppLink } from '../router/RouterContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const hasSocial = Boolean(siteConfig.social.facebook || siteConfig.social.instagram);

  return (
    <footer className="bg-[#2E1050] text-white border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Column 1: Logo on white rounded panel + tagline + registration status */}
          <div className="md:col-span-5">
            <AppLink
              to="/"
              aria-label={`${siteConfig.brandName} home`}
              className="focus-on-dark inline-block rounded-[18px]"
            >
              <BrandLogo variant="footer" />
            </AppLink>

            <p className="mt-4 text-[1.125rem] font-medium text-white">
              {siteConfig.tagline}
            </p>

            {siteConfig.registrationStatus === 'pending' && (
              <p className="mt-4 text-[1rem] leading-[1.6] text-[#EDE6F5] max-w-[44ch]">
                {siteConfig.registrationPendingText}
              </p>
            )}

            {hasSocial && (
              <div className="mt-5 flex items-center gap-4">
                {siteConfig.social.facebook && (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-on-dark text-[#EDE6F5] hover:text-white underline underline-offset-4 text-[1rem]"
                  >
                    Facebook
                  </a>
                )}
                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-on-dark text-[#EDE6F5] hover:text-white underline underline-offset-4 text-[1rem]"
                  >
                    Instagram
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Contact details */}
          <div className="md:col-span-4">
            <h2 className="text-[1.125rem] font-semibold text-white">
              Contact us
            </h2>
            <ul className="mt-4 space-y-3.5 text-[1rem] leading-[1.55] text-[#EDE6F5]">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="focus-on-dark inline-flex items-start gap-2.5 text-white hover:text-[#F2A137] font-medium transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 shrink-0 text-[#F2A137]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>

              {siteConfig.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="focus-on-dark inline-flex items-start gap-2.5 text-white hover:text-[#F2A137] transition-colors break-all"
                  >
                    <Mail className="w-5 h-5 mt-0.5 shrink-0 text-[#F2A137]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </li>
              )}

              <li>
                <a
                  href={siteConfig.officeMapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-on-dark inline-flex items-start gap-2.5 text-[#EDE6F5] hover:text-white underline decoration-white/40 hover:decoration-white underline-offset-4 transition-colors"
                >
                  <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#F2A137]" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {siteConfig.officeAddress}
                    <span className="sr-only"> (opens map in a new tab)</span>
                  </span>
                </a>
              </li>

              <li className="text-[#EDE6F5]">
                Service area: {siteConfig.serviceArea}
              </li>
            </ul>
          </div>

          {/* Column 3: Pages */}
          <div className="md:col-span-3">
            <h2 className="text-[1.125rem] font-semibold text-white">
              Pages
            </h2>
            <nav aria-label="Footer navigation" className="mt-4">
              <ul className="space-y-2.5 text-[1rem] text-[#EDE6F5]">
                <li>
                  <AppLink
                    to="/"
                    className="focus-on-dark hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    Home
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/about"
                    className="focus-on-dark hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    About
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/services"
                    className="focus-on-dark hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    Services
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/contact"
                    className="focus-on-dark hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    Contact
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/privacy"
                    className="focus-on-dark hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    Privacy
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    to="/feedback-and-complaints"
                    className="focus-on-dark hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    Feedback and complaints
                  </AppLink>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Acknowledgement of Country */}
        <div className="mt-10 pt-8 border-t border-white/15">
          <p className="text-[1rem] leading-[1.6] text-[#EDE6F5] max-w-[68ch]">
            {siteConfig.acknowledgementOfCountry}
          </p>
        </div>

        {/* Legal details */}
        <div className="mt-6 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem] text-[#DFD5EB]">
          <span>{siteConfig.legalName}</span>
          <span aria-hidden="true">·</span>
          <span>ABN {siteConfig.abn}</span>
          <span aria-hidden="true">·</span>
          <span>ACN {siteConfig.acn}</span>
        </div>
      </div>
    </footer>
  );
}
