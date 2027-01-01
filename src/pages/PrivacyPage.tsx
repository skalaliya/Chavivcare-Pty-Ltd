import { siteConfig } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { AppLink } from '../router/RouterContext';

export function PrivacyPage() {
  usePageMeta({
    title: `Privacy | ${siteConfig.brandName}`,
    description: `Plain-English privacy policy draft for ${siteConfig.brandName} (${siteConfig.legalName}), explaining how we handle personal information.`,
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
          Privacy
        </h1>

        <p className="mt-4 text-[1.125rem] leading-[1.65] text-[#2A1140] max-w-[68ch]">
          {siteConfig.legalName} (trading as {siteConfig.brandName}) respects your right to privacy. This page explains in plain English how we collect, use, store and protect your personal information, guided by the Australian Privacy Principles under the Privacy Act 1988 (Cth).
        </p>

        <div className="mt-10 space-y-10 max-w-[68ch] text-[1.125rem] leading-[1.65] text-[#2A1140]">
          <section aria-labelledby="privacy-collect">
            <h2 id="privacy-collect" className="text-[1.5rem] font-bold text-[#491974]">
              1. What information we collect
            </h2>
            <p className="mt-3">
              We only collect personal information that we reasonably need to answer your enquiry or provide support. This may include:
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-2 marker:text-[#0B6B74]">
              <li>Your name and contact details, such as your phone number or address.</li>
              <li>Contact details for a family member, carer, advocate or support coordinator if you ask us to speak with them.</li>
              <li>Information about the support you are asking for, your routines and your preferences.</li>
              <li>Sensitive or health information, only when it is needed to support you safely and with your consent (or where required by law).</li>
            </ul>
            <p className="mt-3">
              You do not need to share medical details or your NDIS number through our website. We can talk about those privately when we speak with you.
            </p>
          </section>

          <section aria-labelledby="privacy-why">
            <h2 id="privacy-why" className="text-[1.5rem] font-bold text-[#491974]">
              2. Why we collect it
            </h2>
            <p className="mt-3">We collect your information so we can:</p>
            <ul className="mt-3 list-disc pl-6 space-y-2 marker:text-[#0B6B74]">
              <li>Respond when you call or contact us.</li>
              <li>Understand what support you need and plan services with you.</li>
              <li>Deliver safe, respectful and consistent disability support.</li>
              <li>Manage feedback, complaints and our legal responsibilities.</li>
            </ul>
          </section>

          <section aria-labelledby="privacy-use-share">
            <h2 id="privacy-use-share" className="text-[1.5rem] font-bold text-[#491974]">
              3. How we use and share your information
            </h2>
            <p className="mt-3">
              We use your information only for the purpose you gave it to us, or for a closely related purpose you would reasonably expect.
            </p>
            <p className="mt-3">
              We do not sell your personal information. We only share your information with others when:
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-2 marker:text-[#0B6B74]">
              <li>You give us your permission (for example, speaking with your family member, carer or support coordinator).</li>
              <li>It is needed to keep you or someone else safe in an emergency.</li>
              <li>We are required or authorised by Australian law to share it.</li>
            </ul>
          </section>

          <section aria-labelledby="privacy-storage">
            <h2 id="privacy-storage" className="text-[1.5rem] font-bold text-[#491974]">
              4. Storage and security
            </h2>
            <p className="mt-3">
              We take reasonable steps to protect your personal information from misuse, interference, loss, unauthorised access, modification or disclosure. Only people who need your information to support you or manage our service are given access to it.
            </p>
            <p className="mt-3">
              When we no longer need personal information and are no longer required by law to keep it, we take reasonable steps to destroy or de-identify it.
            </p>
          </section>

          <section aria-labelledby="privacy-access">
            <h2 id="privacy-access" className="text-[1.5rem] font-bold text-[#491974]">
              5. Accessing and correcting your information
            </h2>
            <p className="mt-3">
              You have the right to ask for a copy of the personal information we hold about you. If anything is wrong, incomplete or out of date, you can ask us to correct it.
            </p>
            <p className="mt-3">
              To ask for access or a correction, please call us on{' '}
              <a
                href={siteConfig.phoneHref}
                className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
              >
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="privacy-concern">
            <h2 id="privacy-concern" className="text-[1.5rem] font-bold text-[#491974]">
              6. How to raise a privacy concern
            </h2>
            <p className="mt-3">
              If you have a question or concern about how we handle your privacy, please contact us first so we can look into it and help resolve it.
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-2 marker:text-[#0B6B74]">
              <li>
                Phone:{' '}
                <a
                  href={siteConfig.phoneHref}
                  className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              {siteConfig.email && (
                <li>
                  Email:{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              )}
              <li>Address: {siteConfig.officeAddress}</li>
            </ul>
            <p className="mt-4">
              If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC) at{' '}
              <a
                href="https://www.oaic.gov.au"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B6B74] hover:text-[#491974] underline underline-offset-4"
              >
                oaic.gov.au
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              . You can also visit our{' '}
              <AppLink
                to="/feedback-and-complaints"
                className="font-semibold text-[#5E268B] hover:text-[#491974] underline underline-offset-4"
              >
                Feedback and complaints page
              </AppLink>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
