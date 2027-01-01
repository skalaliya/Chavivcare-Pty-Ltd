import { ClosingCtaBand } from '../components/ClosingCtaBand';
import { CommunityIllustration, IllustrationSlot } from '../components/Illustrations';
import { siteConfig } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function AboutPage() {
  usePageMeta({
    title: `About ${siteConfig.brandName} | Disability support in ${siteConfig.officeSuburb} & NSW`,
    description: `Learn about ${siteConfig.brandName}, our mission, vision, values and directors. Based in ${siteConfig.officeSuburb}, supporting people across ${siteConfig.serviceArea}.`,
  });

  return (
    <>
      {/* Introduction */}
      <section aria-labelledby="about-heading" className="bg-[#FFFBF5] py-12 md:py-16">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <h1
                id="about-heading"
                className="text-[2.125rem] sm:text-[2.75rem] font-bold leading-[1.15] tracking-tight text-[#491974]"
              >
                About {siteConfig.brandName}
              </h1>
              <p className="mt-5 text-[1.1875rem] leading-[1.65] text-[#2A1140] max-w-[60ch]">
                {siteConfig.brandName} is a disability support provider based in{' '}
                {siteConfig.officeSuburb}, Western Sydney, supporting people across{' '}
                {siteConfig.serviceArea}.
              </p>
              <p className="mt-4 text-[1.125rem] leading-[1.65] text-[#2A1140] max-w-[60ch]">
                We work in partnership with people with disability, people who are ageing, and their families. Our focus is simple: listen closely to what matters to you, look at the whole person, and provide support that respects your dignity and choices.
              </p>
            </div>

            <div className="lg:col-span-6">
              <IllustrationSlot
                photoUrl={siteConfig.illustrations.aboutPhotoUrl}
                alt="People working in partnership with ChavivCare"
                className="mx-auto max-w-[500px] lg:max-w-none"
              >
                <CommunityIllustration />
              </IllustrationSlot>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section
        aria-labelledby="mission-vision-heading"
        className="bg-[#F4EDFA] border-y border-[#E3D8EE] py-14 md:py-18"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <h2 id="mission-vision-heading" className="sr-only">
            Our mission and vision
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-7 bg-white rounded-[20px] border border-[#E3D8EE] p-7 sm:p-9">
              <h3 className="text-[1.5rem] sm:text-[1.75rem] font-bold text-[#491974]">
                Our mission
              </h3>
              <ul className="mt-5 space-y-4 text-[1.125rem] leading-[1.6] text-[#2A1140]">
                {siteConfig.mission.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 shrink-0"
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M8 1 Q9 7 15 8 Q9 9 8 15 Q7 9 1 8 Q7 7 8 1 Z"
                          fill="#F2A137"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white rounded-[20px] border border-[#E3D8EE] p-7 sm:p-9 flex flex-col justify-center">
              <h3 className="text-[1.5rem] sm:text-[1.75rem] font-bold text-[#491974]">
                Our vision
              </h3>
              <p className="mt-4 text-[1.25rem] leading-[1.55] font-medium text-[#2A1140]">
                {siteConfig.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section aria-labelledby="values-heading" className="bg-[#FFFBF5] py-16 md:py-20">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-[68ch]">
            <h2
              id="values-heading"
              className="text-[1.75rem] sm:text-[2.25rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
            >
              Our values in practice
            </h2>
            <p className="mt-3 text-[1.125rem] leading-[1.6] text-[#5B4B6B]">
              These six values shape how we listen, plan and work with you every day.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 border-t border-[#E3D8EE]">
            {siteConfig.values.map((value) => (
              <div
                key={value.name}
                className="py-6 border-b border-[#E3D8EE]"
              >
                <dt className="text-[1.3125rem] font-bold text-[#491974]">
                  {value.name}
                </dt>
                <dd className="mt-2 text-[1.125rem] leading-[1.6] text-[#2A1140]">
                  {value.inPractice}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Directors */}
      <section
        aria-labelledby="directors-heading"
        className="bg-[#E6F5F6] border-t border-[#CFE7E9] py-16 md:py-20"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="max-w-[68ch]">
            <h2
              id="directors-heading"
              className="text-[1.75rem] sm:text-[2.25rem] font-bold leading-[1.2] tracking-tight text-[#491974]"
            >
              Our directors
            </h2>
            <p className="mt-3 text-[1.125rem] leading-[1.6] text-[#2A1140]">
              {siteConfig.brandName} is led by our directors in Western Sydney.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[820px]">
            {siteConfig.directors.map((director) => (
              <article
                key={director.name}
                className="bg-white rounded-[20px] border border-[#CFE7E9] p-7 flex items-start gap-5"
              >
                {director.photoUrl ? (
                  <img
                    src={director.photoUrl}
                    alt={director.name}
                    className="w-16 h-16 rounded-full object-cover shrink-0 border border-[#E3D8EE]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-14 h-14 rounded-full bg-[#F4EDFA] text-[#491974] font-bold text-[1.125rem] flex items-center justify-center shrink-0"
                  >
                    {getInitials(director.name)}
                  </div>
                )}

                <div>
                  <h3 className="text-[1.25rem] font-bold leading-[1.3] text-[#491974]">
                    {director.name}
                  </h3>
                  {director.role && (
                    <p className="mt-1 text-[1rem] font-medium text-[#0B6B74]">
                      {director.role}
                    </p>
                  )}
                  {director.bio && (
                    <p className="mt-3 text-[1.0625rem] leading-[1.6] text-[#2A1140]">
                      {director.bio}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
