/**
 * About: a short band under the hero. Two photographs on the left, the policy
 * paragraph and the affiliation logos on the right. The photos are small,
 * straight and side by side.
 *
 * This section used to fill the viewport with the star-trail painting
 * (public/images/art/about-north-star.webp, still on disk) for one paragraph.
 */
export default function About() {
  return (
    <section id="about" data-accent="sepia" className="relative z-10 px-5 py-8 sm:px-8 md:px-12 md:py-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 md:flex-row md:items-center md:gap-10">
        <div className="flex shrink-0 gap-3">
          {[
            ['un', 'Laura at the United Nations', '45% 30%'],
            ['davos-crop', 'Laura at the World Economic Forum in Davos', '50% 50%'],
          ].map(([file, alt, pos]) => (
            <img
              key={file}
              src={`/images/small/about/${file}.webp?v=9`}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-[6.5rem] object-cover md:w-[7.5rem]"
              style={{ objectPosition: pos }}
            />
          ))}
        </div>

        <div>
          <p className="text-[15.5px] leading-relaxed md:text-[16.5px]" style={{ color: 'var(--ink-soft)' }}>
            I believe AGI should enhance humanity and work with us to make a better world. I co-founded
            ASOFI, where we built AI tools and literacy programs with rural cooperatives in Colombia, and
            I contributed to AI policy discussions at UN Women, the World Economic Forum, and the UN
            General Assembly.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-9 gap-y-4">
            {[
              ['https://www.stanford.edu', 'Stanford University', 'stanford', 'h-12'],
              ['https://www.microsoft.com/en-us/research', 'Microsoft Research', 'microsoft', 'h-9'],
              ['https://www.un.org', 'United Nations', 'un', 'h-11'],
            ].map(([href, label, mark, size]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                className="opacity-90 transition-opacity hover:opacity-100"
              >
                <img src={`/images/small/marks/${mark}.webp`} alt={label} loading="lazy" decoding="async" className={`${size} w-auto`} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
