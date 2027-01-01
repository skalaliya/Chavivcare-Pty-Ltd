import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { navLinks } from '../content/siteContent';
import { AppLink, useRouter } from '../router/RouterContext';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape and return focus to toggle button
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:items-center focus:min-h-[48px] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#5E268B] focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <header className="bg-[#FFFBF5] border-b border-[#E8DEF1] md:sticky md:top-0 md:z-40">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 py-2.5 md:py-3 flex items-center justify-between gap-6 md:gap-8">
          {/* Zone 1: Logo */}
          <AppLink
            to="/"
            aria-label={`${siteConfig.brandName} home`}
            className="inline-flex items-center shrink-0 rounded-lg"
          >
            <BrandLogo variant="header" />
          </AppLink>

          {/* Zone 2: Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <AppLink
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[1.0625rem] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#5E268B] font-semibold underline decoration-[#5E268B] decoration-2 underline-offset-8'
                      : 'text-[#2A1140] hover:text-[#5E268B] hover:underline hover:decoration-[#5E268B]/60 hover:decoration-2 hover:underline-offset-8'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>

          {/* Zone 3: Desktop Primary Call Action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-semibold text-[1rem] transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center gap-2 min-h-[48px] min-w-[48px] px-4 rounded-full border border-[#857399] bg-white text-[#2A1140] font-semibold text-[1rem] hover:bg-[#F4EDFA] transition-colors whitespace-nowrap shrink-0"
          >
            {menuOpen ? (
              <>
                <X className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {menuOpen && (
          <nav
            id="mobile-navigation-panel"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E8DEF1] bg-white px-5 py-4"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <li key={link.path}>
                    <AppLink
                      to={link.path}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between min-h-[48px] px-4 rounded-[12px] text-[1.125rem] transition-colors ${
                        isActive
                          ? 'bg-[#F4EDFA] text-[#5E268B] font-semibold underline decoration-[#5E268B] decoration-2 underline-offset-4'
                          : 'text-[#2A1140] hover:bg-[#FFFBF5] font-medium'
                      }`}
                    >
                      <span>{link.label}</span>
                    </AppLink>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-4 border-t border-[#E8DEF1]">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2.5 w-full min-h-[48px] px-6 py-3 rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-semibold text-[1.0625rem] transition-colors"
              >
                <Phone className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Mobile fixed slim bottom call bar (never covers content thanks to footer bottom padding) */}
      <div
        aria-label="Quick call bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#5E268B] border-t border-[#491974] px-4 py-2"
      >
        <a
          href={siteConfig.phoneHref}
          className="focus-on-dark flex items-center justify-center gap-2.5 min-h-[48px] w-full rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-semibold text-[1.0625rem] transition-colors"
        >
          <Phone className="w-5 h-5 shrink-0 text-[#F2A137]" strokeWidth={2} aria-hidden="true" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
      </div>
    </>
  );
}
