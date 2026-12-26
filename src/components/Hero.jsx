import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Plate from './Plate'

/**
 * Hero: a full-bleed painting, with the portrait, name and bio in its empty
 * left third.
 *
 * - The attractor is the largest thing on the screen. The name used to be
 *   (t-name, up to 6.5rem), which read as a company masthead with nothing
 *   about the person; it is now t-name-sm and sits over the bio that used to
 *   open About.
 * - "Stanford CS" is gone: the first sentence of the bio says it.
 * - The plate has thin leader lines painted into it. The text column is capped
 *   at 26rem and centred vertically so none of them cross the paragraph.
 * - On phones the text moves below the painting, in flow, and the plate crops
 *   to the right so the whole attractor stays in frame.
 */
/** An external link in the bio, opened in a new tab. */
function Ext({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-editorial">
      {children}
    </a>
  )
}

export default function Hero() {
  const nameRef = useRef(null)
  const metaRef = useRef(null)
  const cueRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    // gsap.context + revert(), not timeline.kill().
    //
    // StrictMode runs an effect, tears it down, and runs it again. `gsap.from`
    // sets the element to opacity 0 immediately and animates up; kill() stops
    // the tween wherever it happens to be and LEAVES it there, so the teardown
    // freezes the hero at opacity 0 and the second run then animates from 0 to
    // its "current" value, which is also 0. The name never appears.
    //
    // revert() restores the pre-animation inline styles, so the re-run starts
    // clean. This is the reason the whole hero was invisible.
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from(nameRef.current, { opacity: 0, y: 24, duration: 1.1 })
        .from(metaRef.current, { opacity: 0, y: 14, duration: 0.8 }, '-=0.6')
        .from(cueRef.current, { opacity: 0, duration: 0.9 }, '-=0.4')
    })
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      data-accent="indigo"
      className="relative [--hero-h:62svh] [--hero-pos:76%_44%] md:[--hero-h:100svh] md:[--hero-pos:38%_44%] md:[--plate-scale:0.8] md:[--plate-origin:72%_50%]"
    >
      <Plate
        src="/images/art/hero-attractor.webp"
        srcSet="/images/small/art/hero-attractor.webp 1400w, /images/art/hero-attractor.webp 2400w"
        alt="A Lorenz attractor painted as a specimen plate"
        position="var(--hero-pos)"
        height="var(--hero-h)"
        priority
      />

      <div className="px-5 pb-16 pt-2 sm:px-8 md:absolute md:inset-0 md:flex md:[align-items:safe_center] md:px-12 md:pb-8 md:pt-8">
        <div className="max-w-[26rem]">
          {/* The portrait sits beside the name. Stacked above it, the column
              was about 740px tall and ran past the top of a 731px-high
              laptop window. */}
          <div ref={nameRef} className="flex items-center gap-5">
            <img
              src="/images/small/about/portrait-research.webp"
              alt="Laura Gomezjurado"
              width="480"
              height="600"
              fetchPriority="high"
              className="w-[64px] shrink-0 md:w-[76px]"
            />
            <h1 className="t-name-sm md:whitespace-nowrap">Laura Gomezjurado</h1>
          </div>

          <div ref={metaRef}>
            {/* Two paragraphs: current and safety work, then optimization and earlier work. Each "here"
                links one paper from src/data/research.js. */}
            <div className="mt-5 space-y-4 text-[16px] leading-[1.65] md:text-[16.5px]" style={{ color: 'var(--ink)' }}>
              <p>
                I am a{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>computer science</strong>{' '}
                student at{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Stanford</strong>{' '}
                working on training language models that are both efficient and interpretable,
                mainly through sparse attention. Through SPAR, I currently work with{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Belinda&nbsp;Li</strong>{' '}
                (Anthropic) and{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Prof.&nbsp;Jacob&nbsp;Andreas</strong>{' '}
                (MIT) on <Ext href="https://sparai.org/attachments/proposals/reci1DhApjFAtQx7L/deploying-programmatic-attention-google-docs.pdf">deploying programmatic attention in real transformers</Ext>.
                I have also worked on monitoring models for misalignment, studying introspection with{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Kotaro&nbsp;Yoshida</strong>{' '}
                (<Ext href="https://openreview.net/forum?id=pCBz41FHGN">ICLR 2027</Ext>) and the
                monitorability of unverbalized reasoning with{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Uzay&nbsp;Macar</strong>{' '}
                (Anthropic).
              </p>
              <p>
                I&rsquo;ve done work on optimization and training dynamics (
                <Ext href="https://arxiv.org/abs/2605.16341">here</Ext>,{' '}
                <Ext href="https://arxiv.org/abs/2610.17285">here</Ext>,{' '}
                <Ext href="https://arxiv.org/abs/2610.22623">here</Ext>,{' '}
                <Ext href="https://arxiv.org/abs/2604.13082">here</Ext>).
                Previously, I studied
                model editing methods such as task arithmetic (
                <Ext href="https://iclr.cc/virtual/2026/poster/10010981">ICLR 2026</Ext>) and interned at{' '}
                <strong className="font-semibold" style={{ color: 'var(--ink-strong)' }}>Microsoft&nbsp;Research</strong>.
                This past summer, I was at <Ext href="https://www.lila.ai/">Lila&nbsp;Sciences</Ext>.
              </p>
            </div>
          </div>

          {/* Two short lines, each ending left of x=340, where a horizontal
              leader painted into the plate begins at every common viewport. */}
          <div ref={cueRef} className="mt-6 space-y-2">
            <a href="mailto:lpgomez@stanford.edu" className="link-editorial link-bare mono block w-fit" style={{ fontSize: '0.95rem' }}>
              lpgomez [at] stanford.edu
            </a>
            {/* The painted marks that used to sit in the Contact section,
                from scripts/paint/sketches/mark-affiliation.js. */}
            <div className="flex items-center gap-x-6 pt-2">
              {[
                ['https://github.com/LauraGomezjurado', '/images/small/marks/github.webp', 'GitHub'],
                ['https://www.linkedin.com/in/laura-gomezjurado/', '/images/small/marks/linkedin.webp', 'LinkedIn'],
                ['https://scholar.google.com/citations?user=vhmfQwgAAAAJ', '/images/small/marks/googlescholar.webp', 'Google Scholar'],
              ].map(([href, src, name]) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" title={name} className="opacity-90 transition-opacity hover:opacity-100">
                  <img src={src} alt={name} decoding="async" className="h-8 w-auto" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
