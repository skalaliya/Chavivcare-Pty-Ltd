import { siteConfig } from '../config/siteConfig';

/**
 * Renders testimonials when populated in siteConfig.testimonials.
 * Returns null while the list is empty.
 */
export function TestimonialsSection() {
  if (!siteConfig.testimonials || siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#F4EDFA] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <h2
          id="testimonials-heading"
          className="text-[1.75rem] sm:text-[2.125rem] font-bold leading-[1.25] tracking-tight text-[#491974]"
        >
          What people say
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((item) => (
            <figure
              key={item.id}
              className="bg-white rounded-[20px] border border-[#E3D8EE] p-7 flex flex-col justify-between"
            >
              <blockquote className="text-[1.125rem] leading-[1.6] text-[#2A1140]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-[#F0E8F7] text-[1rem]">
                <div className="font-semibold text-[#491974]">{item.author}</div>
                {item.context && (
                  <div className="text-[#5B4B6B]">{item.context}</div>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
