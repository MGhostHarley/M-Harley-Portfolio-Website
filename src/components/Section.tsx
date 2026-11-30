import type { ReactNode } from 'react'
import { headingGapStyles, headingStyles, sectionBandStyles } from './styles'

interface SectionProps {
  id: string
  /** Only the hidden Projects section still uses one; visible sections let the heading speak. */
  eyebrow?: string
  title: string
  /** Short text shown opposite the heading on wide screens. */
  aside?: ReactNode
  children: ReactNode
}

/** One screen of the home page: a heading, then its content. */
export default function Section({
  id,
  eyebrow,
  title,
  aside,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={sectionBandStyles}>
      <div className="page">
        <div
          className={`${headingGapStyles} flex flex-wrap items-end justify-between gap-x-6 gap-y-2`}
        >
          <div>
            {eyebrow && (
              <p className="mb-4 eyebrow text-sm md:text-base">{eyebrow}</p>
            )}
            <h2 id={headingId} className={headingStyles}>
              {title}
            </h2>
          </div>
          {aside && <div className="max-w-[30em] text-muted">{aside}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}
