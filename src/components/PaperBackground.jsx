/**
 * PaperBackground: the sheet the whole site is printed on - a flat paper
 * colour under everything.
 *
 * There used to be a grain layer over the whole page too (live SVG noise,
 * blended). Laura dropped it on 2026-12-05: it was barely visible, and on
 * iPhone Safari it made the page break up and go white while scrolling.
 */
export function PaperGround() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <div className="absolute inset-0" style={{ background: 'var(--paper)' }} />
    </div>
  )
}

export default PaperGround
