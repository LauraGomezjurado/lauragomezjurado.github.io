import { useEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * A paper title in quotes, linked to the paper. The co-authors are listed on
 * the linked page, so the news item does not repeat them.
 */
function Paper({ href, children }) {
  return (
    <>
      &ldquo;
      <a href={href} target="_blank" rel="noopener noreferrer" className="link-editorial">
        {children}
      </a>
      &rdquo;
    </>
  )
}

/**
 * What goes in News: dated events in Laura's path (joining a program or lab,
 * internships, fellowships, awards, competitions, talks, policy events), papers
 * only when a venue accepted them, and press as one line each. Preprints and
 * papers under review are left to the Research list.
 */
const newsItems = [
  {
    date: 'Dec 2026',
    year: '2026',
    content: <><Paper href="https://openreview.net/forum?id=pCBz41FHGN">Introspecting Alignment Shifts Beyond Behaviors Implanted Through Fine-Tuning</Paper> at ICLR 2027.</>,
    badge: 'Paper',
  },
  {
    date: 'Nov 2026',
    year: '2026',
    content: <>Interviewed by <a href="https://ngc.nikkei.com/hclab/article/DGXZQOLM168G20W6A111C2000000/" target="_blank" rel="noopener noreferrer" className="link-editorial">Nikkei HC Lab</a>.</>,
    badge: 'Featured',
  },
  {
    date: 'Oct 2026',
    year: '2026',
    content: <><Paper href="https://arxiv.org/abs/2604.13082">The Long Delay to Arithmetic Generalization</Paper> at the NeurIPS 2026 Interpretability as a Science WS.</>,
    badge: 'Paper',
  },
  {
    date: 'Sep 2026 to now',
    year: '2026',
    content: (
      <>
        Joined <a href="https://sparai.org/" target="_blank" rel="noopener noreferrer" className="link-editorial">SPAR</a> with <a href="https://belindal.github.io/" target="_blank" rel="noopener noreferrer" className="link-editorial">Belinda Li</a> (Anthropic) and{' '}
        <a href="https://www.mit.edu/~jda/" target="_blank" rel="noopener noreferrer" className="link-editorial">Prof. Jacob Andreas</a> (MIT) on{' '}
        <a href="https://sparai.org/projects/f26/" target="_blank" rel="noopener noreferrer" className="link-editorial">programmatic attention in real transformers</a>.
      </>
    ),
    badge: 'Research',
  },
  {
    date: 'June to Sep 2026',
    year: '2026',
    content: <>AI Residency at <a href="https://www.lila.ai/" target="_blank" rel="noopener noreferrer" className="link-editorial">Lila Sciences</a>.</>,
    badge: 'Industry',
  },
  {
    date: 'June 2026',
    year: '2026',
    content: <><Paper href="https://arxiv.org/abs/2605.16341">Orth-Dion</Paper> at the ICML 2026 CoLoRAI WS.</>,
    badge: 'Paper',
  },
  {
    date: 'Apr 2026',
    year: '2026',
    content: <><Paper href="https://openreview.net/forum?id=lDs4vkSX7J">The Geometry of Spectral Gradient Descent</Paper>, oral at the ICLR 2026 GRaM WS.</>,
    badge: 'Oral',
  },
  {
    date: 'Feb 2026',
    year: '2026',
    content: <>Joined the <a href="https://sparai.org/" target="_blank" rel="noopener noreferrer" className="link-editorial">Supervised Program for Alignment Research (SPAR)</a> with <a href="https://www.uzaymacar.com/" target="_blank" rel="noopener noreferrer" className="link-editorial">Uzay Macar</a> (Anthropic) on interpretability of latent reasoning models.</>,
    badge: 'Research',
  },
  {
    date: 'Jan 2026',
    year: '2026',
    content: <><Paper href="https://iclr.cc/virtual/2026/poster/10010981">On Fairness of Task Arithmetic</Paper> at ICLR 2026.</>,
    badge: 'Paper',
  },
  { date: 'June to Aug 2025', year: '2025', content: 'Research internship at Microsoft Research.', badge: 'Industry' },
  { date: 'Jan 2025', year: '2025', content: 'Featured in Mission Magazine, Issue 12.', badge: 'Featured' },
  { date: 'Jan 2025', year: '2025', content: 'Youth Delegate at the World Economic Forum in Davos.', badge: 'Event' },
  { date: 'Dec 2024', year: '2024', content: 'Presented AI for respiratory disease detection at Prototypes for Humanity, Dubai.', badge: 'Talk' },
  {
    date: 'Dec 2024',
    year: '2024',
    content: <><Paper href="https://academic.oup.com/innovateage/article/8/Supplement_1/175/7935562">Daily and Technological Challenges and Needs in Older Ages</Paper>, with Li Fei-Fei and Laura Carstensen, in Innovation in Aging.</>,
    badge: 'Paper',
  },
  { date: 'Jun to Aug 2024', year: '2024', content: 'AI for drug discovery at the Ersilia Open Source Initiative.', badge: 'Research' },
  { date: 'Mar 2024', year: '2024', content: 'Attended the UN Commission on the Status of Women.', badge: 'Event' },
  { date: 'Sep 2023', year: '2023', content: 'Attended the UN General Assembly.', badge: 'Event' },
  { date: 'Sep 2023', year: '2023', content: 'Started a B.S. in Computer Science at Stanford.', badge: 'Education' },
  { date: 'Jun 2023', year: '2023', content: 'Masason Foundation Fellow.', badge: 'Award' },
  {
    date: 'Mar 2023',
    year: '2023',
    content: <><Paper href="https://ieeexplore.ieee.org/document/10125536">Txt2Vid-Web</Paper> at the IEEE Data Compression Conference (DCC 2023).</>,
    badge: 'Paper',
  },
  { date: 'Feb 2023', year: '2023', content: <>Wrote <a href="https://girlup.org/voices/artificial-intelligence-a-tool-for-equality" target="_blank" rel="noopener noreferrer" className="link-editorial">Artificial Intelligence: A Tool for Equality</a> for Girl Up, UN Foundation.</>, badge: 'Featured' },
  { date: 'Dec 2022', year: '2022', content: 'Featured by UN Women as an adolescent leader in the Generation Equality Multi-Stakeholder Leadership Group.', badge: 'Featured' },
  { date: 'Sep 2022', year: '2022', content: 'Spoke at a Global Teen Leaders session at the UN General Assembly (UNGA77).', badge: 'Talk' },
  { date: '2022', year: '2022', content: 'Global Teen Leader, We Are Family Foundation.', badge: 'Award' },
  { date: '2022', year: '2022', content: 'Co-founded Colombia’s team for the European Girls’ Olympiad in Informatics and competed in it.', badge: 'Competition' },
]

/**
 * News: editorial timeline grouped by year, with a continuous vertical rail.
 * Each entry reveals with a staggered slide-in so it reads like a sequence
 * rather than a wall. Sticky year markers anchor position as the reader scrolls.
 */
export default function News() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const itemsRef = useRef([])

  // Group by year while preserving order
  const groups = useMemo(() => {
    const seen = new Map()
    newsItems.forEach((item) => {
      if (!seen.has(item.year)) seen.set(item.year, [])
      seen.get(item.year).push(item)
    })
    return Array.from(seen.entries())
  }, [])

  useEffect(() => {
    // Scoped with gsap.context so teardown reverts only THIS section's tweens
    // and triggers. The previous cleanup called ScrollTrigger.getAll().kill(),
    // which tore down every other panel's triggers too - and because StrictMode
    // mounts, unmounts and remounts, whichever panel happened to unmount last
    // could leave the others' scrubbed elements stranded at opacity 0.
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', end: 'top 55%', scrub: 1 },
          }
        )
      }

      itemsRef.current.forEach((el) => {
        if (!el) return
        gsap.fromTo(
          el,
          { opacity: 0, x: -16 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 70%', scrub: 1 },
          }
        )
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="news"
      data-accent="payne"
      className="relative z-10 px-5 py-24 sm:px-8 md:px-12 md:py-32"
    >
      {/*
        The dense panel. Everything either side of it is large and airy - a
        full-bleed plate, then spreads, then press images - so this one earns its
        place by being tight: small type, close leading, no art at all. Contrast
        of density is what stops six panels reading as six rows of a table.

        Gone from here: the 1px badge boxes (a bordered rectangle is the most
        software-looking element available), the glowing rail dots, and the
        rgba(143,175,214) blue in them - a leftover from the dark theme sitting
        in a warm palette.
      */}
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-12 md:mb-16">
          <h2 ref={titleRef} className="t-section">
            News
          </h2>
        </header>

        <div className="space-y-10 md:space-y-12">
          {groups.map(([year, items]) => (
            <section key={year} className="relative">
              {/*
                One bed per year, in the margin beside its heading.

                Deliberately not the research section's move - there, a single
                figure holds position and mutates as you scroll, and repeating
                that here would make the page look like it knows one trick.
                These are separate specimens that do not move; what varies is
                the DATA. The number of laminae in a bed is the number of things
                that happened that year, so 2026 is thick and finely banded and
                2023 is a thin quiet layer. The drawing is a count.
              */}
              <img
                src={`/images/marks/year-${year}.webp`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute right-full top-1 mr-8 hidden w-[clamp(96px,11vw,185px)] lg:block xl:mr-12"
              />

              <h3
                className="mono mb-4 border-t pt-3"
                style={{ color: 'var(--accent)', borderColor: 'var(--hairline)' }}
              >
                {year}
              </h3>

              <ul className="space-y-3 md:space-y-3.5">
                {items.map((item, idx) => (
                  <li
                    key={`${item.date}-${idx}`}
                    ref={(el) => itemsRef.current.push(el)}
                    className="grid grid-cols-[84px_1fr] gap-4 md:grid-cols-[124px_1fr] md:gap-6"
                  >
                    <span
                      className="mono pt-[0.15em] leading-snug"
                      style={{ color: 'var(--ink-quiet)', fontSize: '0.875rem' }}
                    >
                      {item.date}
                    </span>
                    <p className="text-[14.5px] leading-[1.55] md:text-[15.5px]" style={{ color: 'var(--ink-soft)' }}>
                      {item.badge && (
                        <span className="news-tag mr-2">{item.badge}</span>
                      )}
                      {item.content}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
