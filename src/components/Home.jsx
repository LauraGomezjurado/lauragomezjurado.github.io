import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './Hero'
import About from './About'
import News from './News'
import Research from './Research'
import Featured from './Featured'

/**
 * Home: the score.
 *
 *   Hero      full-bleed painting, the name set large over it      indigo
 *   About     narrow column, no art - a deliberate rest            sepia
 *   Research  a painting that holds while the text scrolls past    per project
 *   News      dense small-type list, no art - the contrast         payne
 *   Featured  fewer, larger press plates, irregular                sienna
 *
 * There is no divider between them. Varied shape is what separates the panels;
 * a repeated rule is what made five panels read as five rows of a table.
 *
 * The two captioned full-width bands that used to sit here are gone. A drawing
 * with "PLATE I" and a caption under it stops being a drawing and becomes a
 * specimen with a museum card, and neither band carried any weight - the page
 * read exactly the same without them. Both paintings moved into Research, where
 * the scroll depends on them.
 *
 * data-accent lives on each panel's own <section>, not on a wrapper here - they
 * already own their id, and two nested sections would duplicate it. Research is
 * the exception: it sets its accent from whichever painting is currently held,
 * so colour moves WITHIN that section rather than only between sections.
 */
export default function Home() {
  // Featured and News reveal each item at a scroll position that ScrollTrigger
  // measures once, when they mount. Anything that later changes the page height
  // above them (a Research topic filter, "Show more", fonts or images arriving)
  // leaves those positions wrong, and the items wait at opacity 0 far below
  // where they now are. Re-measuring whenever the page height changes fixes it.
  useEffect(() => {
    let frame = 0
    let lastHeight = document.body.scrollHeight
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight
      if (h === lastHeight) return
      lastHeight = h
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    })
    ro.observe(document.body)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Research />
      <Featured />
      <News />
    </>
  )
}
