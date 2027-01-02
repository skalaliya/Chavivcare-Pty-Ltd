import { ArrowRight, Briefcase, Clock, Compass, Home as HomeIcon, Lightbulb, Map, MapPin } from 'lucide-react';
import { ClosingCtaBand } from '../components/ClosingCtaBand';
import { HeroIllustration, IllustrationSlot } from '../components/Illustrations';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { siteConfig } from '../config/siteConfig';
import {
  getServiceCategories,
  gettingStartedSteps,
  ServiceCategoryId,
} from '../content/siteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { AppLink } from '../router/RouterContext';

const categoryIcons: Record<ServiceCategoryId, typeof HomeIcon> = {
  'at-home': HomeIcon,
  'out-and-about': Compass,
  'skills-and-independence': Lightbulb,
  work: Briefcase,
};

export function HomePage() {
  usePageMeta({
    title: `${siteConfig.brandName} | Disability support in ${siteConfig.serviceArea}`,
    description: `${siteConfig.brandName} supports people with disability across ${siteConfig.serviceArea}, at home, in the community and in everyday life. Call ${siteConfig.phoneDisplay}.`,
  });

  const categories = getServiceCategories();

  return (
    <>
      {/* 1. Hero */}
      <section aria-labelledby="hero-heading" className="bg-[#FFFBF5]">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 pt-6 pb-10 sm:pt-10 sm:pb-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <h1
                id="hero-heading"
                className="text-[2.125rem] sm:text-[2.75rem] lg:text-[3.25rem] font-bold leading-[1.12] tracking-tight text-[#491974]"
              >
                Support that helps you live life your way.
              </h1>

              <p className="mt-4 sm:mt-5 text-[1.125rem] sm:text-[1.25rem] leading-[1.58] text-[#2A1140] max-w-[54ch]">
                {siteConfig.brandName} supports people with disability across{' '}
                {siteConfig.serviceArea}, at home, in the community and in everyday life.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
                <AppLink
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#5E268B] hover:bg-[#491974] text-white font-semibold text-[1.0625rem] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Talk to us</span>
                  <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </AppLink>

                <AppLink
                  to="/services"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full border-2 border-[#0B6B74] bg-white hover:bg-[#E6F5F6] text-[#0B6B74] font-semibold text-[1.0625rem] transition-colors whitespace-nowrap shrink-0"
                >
                  See our services
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <IllustrationSlot
                photoUrl={siteConfig.illustrations.heroPhotoUrl}
                alt="People supported by ChavivCare living life their way"
                className="mx-auto max-w-[520px] lg:max-w-none"
              >
                <HeroIllustration />
              </IllustrationSlot>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quiet facts strip */}
      <section
        aria-label="Key service facts"
        className="bg-[#F4EDFA] border-y border-[#E3D8EE]"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8 py-6 sm:py-7">
          <ul className="grid grid-cols-1 md:grid-cols-[auto_auto_auto] md:justify-between gap-4 md:gap-8 text-[1.0625rem] font-medium text-[#2A1140]">
            <li className="flex items-start md:pr-8 md:border-r md:border-[#D9C9E8]">
              <Map className="mr-2.5 mt-0.5 shrink-0 w-5 h-5 text-[#028D98]" strokeWidth={1.75} aria-hidden="true" />
              <span>{siteConfig.serviceArea}</span>
            </li>
            <li className="flex items-start md:pr-8 md:border-r md:border-[#D9C9E8]">
              <Clock className="mr-2.5 mt-0.5 shrink-0 w-5 h-5 text-[#028D98]" strokeWidth={1.75} aria-hidden="true" />
              <span>{siteConfig.openingHoursShort}</span>
            </li>
            <li className="flex items-start">
              <MapPin className="mr-2.5 mt-0.5 shrink-0 w-5 h-5 text-[#028D98]" strokeWidth={1.75} aria-hidden="true" />
              <span>{siteConfig.officeAddress}</span>
            </li>
          </ul>
          <p className="mt-3.5 text-[0.9375rem] leading-[1.5] text-[#5B4B6B]">
            {siteConfig.emergencyNotice}
          </p>
        </div>
      </section>

      {/* 3. How we can help */}
      <section aria-labelledby="how-we-help-heading" className="bg-[#FFFBF5] py-16 md:py-20">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-[68ch]">
            <h2
              id="how-we-help-heading"
              className="text-[1.75rem] sm:text-[2.25rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
            >
              How we can help
            </h2>
            <p className="mt-3 text-[1.125rem] leading-[1.6] text-[#5B4B6B]">
              We provide everyday support shaped around what matters to you.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => {
              const Icon = categoryIcons[category.id];
              return (
                <article
                  key={category.id}
                  className="bg-white rounded-[20px] border border-[#E3D8EE] p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#C7B3DC]"
                >
                  <div>
                    <div
                      className="inline-flex items-center justify-center w-12 h-12 rounded-[14px] bg-[#E6F5F6]"
                      aria-hidden="true"
                    >
                      <Icon className="w-6 h-6 text-[#028D98]" strokeWidth={1.75} />
                    </div>

                    <h3 className="mt-5 text-[1.375rem] font-bold leading-[1.3] text-[#491974]">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-[1.125rem] leading-[1.6] text-[#2A1140]">
                      {category.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <AppLink
                      to={`/services#${category.id}`}
                      className="inline-flex items-center gap-2 min-h-[44px] text-[1.0625rem] font-semibold text-[#5E268B] hover:text-[#491974] underline decoration-[#5E268B]/40 hover:decoration-[#491974] underline-offset-4 transition-colors"
                    >
                      <span>See {category.title.toLowerCase()} services</span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    </AppLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. What guides us */}
      <section
        aria-labelledby="what-guides-us-heading"
        className="bg-[#E6F5F6] border-y border-[#CFE7E9] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <h2
                id="what-guides-us-heading"
                className="text-[1.75rem] sm:text-[2.25rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
              >
                What guides us
              </h2>
              <p className="mt-4 text-[1.125rem] leading-[1.65] text-[#2A1140] max-w-[58ch]">
                {siteConfig.mission[0]} We listen to what you expect of us, aim to exceed it, and provide care that looks at the whole person.
              </p>

              <div className="mt-7">
                <AppLink
                  to="/about"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-white border border-[#0B6B74] text-[#0B6B74] hover:bg-[#0B6B74] hover:text-white font-semibold text-[1.0625rem] transition-colors"
                >
                  <span>Read more about us</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-[1.125rem] font-semibold text-[#0B6B74]">
                Our six values
              </h3>
              <ul className="mt-4 divide-y divide-[#C5E2E5] border-y border-[#C5E2E5]">
                {siteConfig.values.map((value) => (
                  <li
                    key={value.name}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <span className="text-[1.25rem] font-semibold text-[#491974]">
                      {value.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#F2A137] shrink-0"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M8 1 Q9 7 15 8 Q9 9 8 15 Q7 9 1 8 Q7 7 8 1 Z"
                          fill="#F2A137"
                        />
                      </svg>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Getting started */}
      <section aria-labelledby="getting-started-heading" className="bg-[#FFFBF5] py-16 md:py-20">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-[68ch]">
            <h2
              id="getting-started-heading"
              className="text-[1.75rem] sm:text-[2.25rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
            >
              Getting started
            </h2>
            <p className="mt-3 text-[1.125rem] leading-[1.6] text-[#5B4B6B]">
              Starting support should feel calm and straightforward.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {gettingStartedSteps.map((step) => (
              <li
                key={step.number}
                className="pt-6 border-t-2 border-[#D8C6E9]"
              >
                <span className="inline-block text-[1.125rem] font-bold text-[#0B6B74] tabular-nums">
                  Step {step.number}
                </span>
                <h3 className="mt-2 text-[1.375rem] font-bold leading-[1.3] text-[#491974]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[1.125rem] leading-[1.6] text-[#2A1140]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Testimonials (renders nothing while empty) */}
      <TestimonialsSection />

      {/* 7. Closing call-to-action band */}
      <ClosingCtaBand />
    </>
  );
}
