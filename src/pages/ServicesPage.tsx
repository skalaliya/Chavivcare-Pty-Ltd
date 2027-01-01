import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ClosingCtaBand } from '../components/ClosingCtaBand';
import { siteConfig } from '../config/siteConfig';
import {
  getServiceCategories,
  getServicesFaq,
  whoWeSupportList,
} from '../content/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta({
    title: `Our Services | ${siteConfig.brandName}`,
    description: `Explore disability support services from ${siteConfig.brandName}: support at home, out and about, skills and independence, and work across ${siteConfig.serviceArea}.`,
  });

  const categories = getServiceCategories();
  const faqItems = getServicesFaq();
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Page header & Jump links */}
      <section aria-labelledby="services-heading" className="bg-[#FFFBF5] pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-[68ch]">
            <h1
              id="services-heading"
              className="text-[2.125rem] sm:text-[2.75rem] font-bold leading-[1.15] tracking-tight text-[#491974]"
            >
              Our services
            </h1>
            <p className="mt-4 text-[1.25rem] leading-[1.6] text-[#2A1140]">
              Every person is different. Tell us what you need and we&apos;ll talk through how we can help.
            </p>
          </div>

          <nav aria-label="Jump to a service section" className="mt-8">
            <p className="text-[1rem] font-medium text-[#5B4B6B] mb-3">
              Jump to a section:
            </p>
            <ul className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#${category.id}`}
                    className="inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-full bg-white border border-[#857399] text-[#491974] hover:bg-[#F4EDFA] hover:border-[#5E268B] font-semibold text-[1rem] transition-colors whitespace-nowrap"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#who-we-support"
                  className="inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-full bg-white border border-[#857399] text-[#491974] hover:bg-[#F4EDFA] hover:border-[#5E268B] font-semibold text-[1rem] transition-colors whitespace-nowrap"
                >
                  Who we support
                </a>
              </li>
              <li>
                <a
                  href="#common-questions"
                  className="inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-full bg-white border border-[#857399] text-[#491974] hover:bg-[#F4EDFA] hover:border-[#5E268B] font-semibold text-[1rem] transition-colors whitespace-nowrap"
                >
                  Common questions
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      {/* Four grouped service sections */}
      <div className="bg-[#FFFBF5] pb-12">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 space-y-14 md:space-y-16">
          {categories.map((category, index) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`heading-${category.id}`}
              className={`scroll-mt-28 pt-10 ${
                index === 0 ? 'border-t border-[#E3D8EE]' : 'border-t border-[#E3D8EE]'
              }`}
            >
              <div className="max-w-[68ch]">
                <h2
                  id={`heading-${category.id}`}
                  className="text-[1.75rem] sm:text-[2.125rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
                >
                  {category.title}
                </h2>
                <p className="mt-2.5 text-[1.125rem] leading-[1.6] text-[#5B4B6B]">
                  {category.summary}
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((service) => (
                  <article
                    key={service.id}
                    className="bg-white rounded-[20px] border border-[#E3D8EE] p-7"
                  >
                    <h3 className="text-[1.25rem] font-bold leading-[1.35] text-[#491974]">
                      {service.name}
                    </h3>
                    {service.availabilityNote && (
                      <p className="mt-1.5 text-[0.9375rem] font-medium text-[#5B4B6B]">
                        {service.availabilityNote}
                      </p>
                    )}
                    <p className="mt-3 text-[1.125rem] leading-[1.6] text-[#2A1140]">
                      {service.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Who we support */}
      <section
        id="who-we-support"
        aria-labelledby="who-we-support-heading"
        className="scroll-mt-28 bg-[#E6F5F6] border-y border-[#CFE7E9] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-[68ch]">
            <h2
              id="who-we-support-heading"
              className="text-[1.75rem] sm:text-[2.125rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
            >
              Who we support
            </h2>
            <p className="mt-4 text-[1.125rem] leading-[1.6] text-[#2A1140]">
              We welcome enquiries from people with a wide range of support needs, and their families, including:
            </p>
          </div>

          <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3.5 max-w-[760px] list-disc pl-6 text-[1.125rem] leading-[1.6] text-[#2A1140] marker:text-[#0B6B74]">
            {whoWeSupportList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Short FAQ with accessible expandable items */}
      <section
        id="common-questions"
        aria-labelledby="faq-heading"
        className="scroll-mt-28 bg-[#FFFBF5] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-[68ch]">
            <h2
              id="faq-heading"
              className="text-[1.75rem] sm:text-[2.125rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
            >
              Common questions
            </h2>
          </div>

          <div className="mt-8 max-w-[780px] divide-y divide-[#E3D8EE] border-y border-[#E3D8EE]">
            {faqItems.map((item) => {
              const isOpen = Boolean(openFaqIds[item.id]);
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div key={item.id} className="py-2">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(item.id)}
                      className="w-full flex items-center justify-between gap-4 py-4 text-left min-h-[48px] text-[1.1875rem] font-semibold text-[#491974] hover:text-[#5E268B] transition-colors"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#0B6B74] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5 pr-6 text-[1.125rem] leading-[1.6] text-[#2A1140] max-w-[68ch]"
                  >
                    <p>{item.answer}</p>
                    {item.note && (
                      <p className="mt-3 text-[1rem] text-[#5B4B6B]">{item.note}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
