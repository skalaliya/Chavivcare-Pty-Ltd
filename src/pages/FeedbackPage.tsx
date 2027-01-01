import { Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { AppLink } from '../router/RouterContext';

export function FeedbackPage() {
  usePageMeta({
    title: `Feedback and complaints | ${siteConfig.brandName}`,
    description: `How to share feedback or make a complaint with ${siteConfig.brandName}, and how to contact the ${siteConfig.ndisCommission.name}.`,
  });

  return (
    <div className="bg-[#FFFBF5] py-12 md:py-16">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8">
        {/* Draft note */}
        <div
          role="note"
          className="rounded-[16px] border border-[#D9C9E8] bg-[#F4EDFA] px-5 py-3.5 text-[1rem] font-semibold text-[#491974]"
        >
          Draft for review before launch.
        </div>

        <h1 className="mt-6 text-[2.125rem] sm:text-[2.75rem] font-bold leading-[1.15] tracking-tight text-[#491974]">
          Feedback and complaints
        </h1>

        <p className="mt-4 text-[1.1875rem] leading-[1.65] text-[#2A1140] max-w-[68ch]">
          Everyone has the right to speak up, share a suggestion or make a complaint. Your feedback helps us do better. Speaking up will never negatively affect the support you receive.
        </p>

        <div className="mt-10 space-y-10 max-w-[68ch] text-[1.125rem] leading-[1.65] text-[#2A1140]">
          <section aria-labelledby="feedback-how">
            <h2 id="feedback-how" className="text-[1.5rem] font-bold text-[#491974]">
              How to contact us
            </h2>
            <p className="mt-3">
              You can tell us what is working well or what needs to change in whichever way feels easiest for you:
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-2.5 marker:text-[#0B6B74]">
              <li>
                Call us on{' '}
                <a
                  href={siteConfig.phoneHref}
                  className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
                >
                  {siteConfig.phoneDisplay}
                </a>
                .
              </li>
              {siteConfig.email && (
                <li>
                  Email us at{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </li>
              )}
              <li>
                Write to or visit our office at {siteConfig.officeAddress}.
              </li>
              <li>
                Use our{' '}
                <AppLink
                  to="/contact"
                  className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
                >
                  Contact page
                </AppLink>
                .
              </li>
            </ul>
          </section>

          <section aria-labelledby="feedback-advocate">
            <h2 id="feedback-advocate" className="text-[1.5rem] font-bold text-[#491974]">
              Someone can help you or speak for you
            </h2>
            <p className="mt-3">
              You do not have to do this alone. A family member, carer, friend, independent advocate or support coordinator can help you share feedback or make a complaint on your behalf, with your permission.
            </p>
          </section>

          <section aria-labelledby="feedback-next">
            <h2 id="feedback-next" className="text-[1.5rem] font-bold text-[#491974]">
              What happens next
            </h2>
            <p className="mt-3">When you share feedback or make a complaint:</p>
            <ul className="mt-3 list-disc pl-6 space-y-2.5 marker:text-[#0B6B74]">
              <li>We listen carefully and take what you say seriously.</li>
              <li>We keep your details private and only share them with people who need to help resolve the issue.</li>
              <li>We look into what happened fairly and keep you updated as we work through it.</li>
              <li>We talk with you about the outcome and what we can change so things work better.</li>
            </ul>
          </section>

          <section
            aria-labelledby="feedback-commission"
            className="rounded-[20px] border border-[#CFE7E9] bg-[#E6F5F6] p-7"
          >
            <h2 id="feedback-commission" className="text-[1.375rem] font-bold text-[#491974]">
              Other ways to make a complaint
            </h2>
            <p className="mt-3 text-[1.125rem] leading-[1.6] text-[#2A1140]">
              You can also contact the {siteConfig.ndisCommission.name} on{' '}
              <a
                href={siteConfig.ndisCommission.phoneHref}
                className="font-semibold text-[#0B6B74] hover:text-[#491974] underline underline-offset-4"
              >
                {siteConfig.ndisCommission.phoneDisplay}
              </a>{' '}
              or at{' '}
              <a
                href={siteConfig.ndisCommission.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B6B74] hover:text-[#491974] underline underline-offset-4"
              >
                {siteConfig.ndisCommission.websiteDisplay}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </section>

          <div className="pt-2">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-semibold text-[1.0625rem] transition-colors"
            >
              <Phone className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
