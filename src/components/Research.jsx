import { useMemo, useState } from 'react'
import { papers, projects, TAG_ORDER } from '../data/research'
import { small } from '../small'

// Listed topics first, in TAG_ORDER; the rest after them by count.
const rank = (t) => {
  const i = TAG_ORDER.indexOf(t)
  return i < 0 ? TAG_ORDER.length : i
}
const byPriority = (a, b) => rank(a) - rank(b)

/**
 * Research: a publication list. Papers first, then projects without a paper.
 * Each entry gives the title, the authors with Laura in bold, venue and date,
 * one or two plain sentences, links and topic tags. Clicking a tag filters
 * both lists to that topic.
 *
 * Each entry takes its accent from its own painting's lead pigment, and the
 * painting appears as a small plate beside the entry.
 */

function Authors({ authors, me }) {
  if (!authors) return null
  const i = authors.indexOf(me)
  if (i < 0) return <>{authors}</>
  return (
    <>
      {authors.slice(0, i)}
      <strong style={{ color: 'var(--ink-strong)', fontWeight: 600, whiteSpace: 'nowrap' }}>{me}</strong>
      {authors.slice(i + me.length)}
    </>
  )
}

// Renders [text](url) inside a summary as a link.
function Summary({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return m ? (
      <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className="link-editorial">
        {m[1]}
      </a>
    ) : (
      part
    )
  })
}

function Entry({ item, activeTag, onTag }) {
  const pigment = item.plate?.pigment
  const accentStyle = pigment
    ? { '--accent': `var(--${pigment})`, '--accent-quiet': `color-mix(in srgb, var(--${pigment}) 70%, var(--ink))` }
    : undefined

  return (
    <article className="research-entry" style={accentStyle}>
      <div className="research-thumb" aria-hidden="true">
        {item.plate && <img src={small(item.plate.src)} alt="" loading="lazy" decoding="async" />}
      </div>

      <div className="min-w-0">
        <h3 className="research-title">{item.title}</h3>

        {item.authors && (
          <p className="research-authors">
            <Authors authors={item.authors} me={item.me} />
          </p>
        )}

        <p className="research-venue">
          {[item.venue || item.role, item.date].filter(Boolean).join(' · ')}
        </p>

        <p className="research-summary">
          <Summary text={item.summary} />
        </p>

        <div className="research-foot">
          {Object.entries(item.links).map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="link-editorial"
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {label}
            </a>
          ))}
          <span className="research-tags">
            {[...item.tags].sort(byPriority).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onTag(activeTag === t ? null : t)}
                className={activeTag === t ? 'is-on' : undefined}
              >
                {t}
              </button>
            ))}
          </span>
        </div>
      </div>
    </article>
  )
}

export default function Research() {
  const [activeTag, setActiveTag] = useState(null)

  const allTags = useMemo(() => {
    const counts = new Map()
    ;[...papers, ...projects].forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)))
    return [...counts.entries()].sort((a, b) => rank(a[0]) - rank(b[0]) || b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [])
  // The filter row shows topics shared by two or more entries; the rest open
  // behind "More topics". A tag clicked inside an entry stays visible here.
  const [showAll, setShowAll] = useState(false)
  const shownTags = allTags
    .filter(([t, n]) => showAll || n >= 2 || t === activeTag)
    .map(([t]) => t)
  const hiddenCount = allTags.filter(([, n]) => n < 2).length

  // With no topic selected, the list opens on papers only. Papers marked
  // `hidden` and all projects wait behind the button. Selecting a topic shows
  // every entry with that tag.
  const [expanded, setExpanded] = useState(false)
  const isShownFirst = (p) => papers.includes(p) && !p.hidden
  const keep = (p) => (activeTag ? p.tags.includes(activeTag) : expanded || isShownFirst(p))
  const groups = [
    ['Papers', papers.filter(keep)],
    ['Projects', projects.filter(keep)],
  ]
  const unlinkedCount = [...papers, ...projects].filter((p) => !isShownFirst(p)).length

  return (
    <section id="portfolio" data-accent="sap" className="relative z-10 px-5 pb-16 pt-6 sm:px-8 md:px-12 md:pt-8">
      <div className="mx-auto w-full max-w-4xl">
        <header className="mb-10">
          <h2 className="t-section mb-5">Research</h2>
          <div className="research-filter" role="group" aria-label="Filter by topic">
            <button type="button" onClick={() => setActiveTag(null)} className={!activeTag ? 'is-on' : undefined}>
              All
            </button>
            {shownTags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTag(activeTag === t ? null : t)}
                className={activeTag === t ? 'is-on' : undefined}
              >
                {t}
              </button>
            ))}
            <button type="button" className="research-more" onClick={() => setShowAll((v) => !v)}>
              {showAll ? 'Fewer topics' : `${hiddenCount} more topics`}
            </button>
          </div>
        </header>

        {groups.map(([label, items]) =>
          items.length ? (
            <div key={label} className="mb-14">
              <h3 className="mono mb-6">{label}</h3>
              <div className="space-y-10">
                {items.map((item) => (
                  <Entry key={item.id} item={item} activeTag={activeTag} onTag={setActiveTag} />
                ))}
              </div>
              {items.some((i) => i.authors?.includes('*')) && (
                <p className="mt-6 text-[13px]" style={{ color: 'var(--ink-quiet)' }}>* Equal contribution</p>
              )}
            </div>
          ) : null
        )}

        {!activeTag && unlinkedCount > 0 && (
          <button type="button" className="btn-ghost mono inline-flex items-baseline gap-3" onClick={() => setExpanded((v) => !v)}>
            <span>{expanded ? 'Show fewer' : `Show ${unlinkedCount} more`}</span>
            <span aria-hidden="true">{expanded ? '↑' : '↓'}</span>
          </button>
        )}
      </div>
    </section>
  )
}
