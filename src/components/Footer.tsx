import { useEffect, useRef } from 'react'
import { profile, resumeUrl } from '../data/profile'

const links = [
  { title: 'Case studies', href: '/case-studies/' },
  { title: 'FAQ', href: '/faq/' },
  { title: 'Resume', href: resumeUrl, download: true },
]

/** Case studies and FAQ live here and in the sections they extend, not the nav. */
export default function Footer({ currentPage }: { currentPage?: string }) {
  const footerRef = useRef<HTMLElement>(null)

  // The last screen of each page makes room for the footer, so keep --ftr
  // equal to its real height (it wraps differently on phones).
  useEffect(() => {
    const footer = footerRef.current
    if (!footer || typeof ResizeObserver === 'undefined') return
    const root = document.documentElement
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize[0]?.blockSize ?? footer.offsetHeight
      root.style.setProperty('--ftr', `${height}px`)
    })
    observer.observe(footer)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--ftr')
    }
  }, [])

  return (
    <footer ref={footerRef} className="relative z-1 border-t border-line">
      {/* Phones: centered, copyright above the links. Wider: copyright left, links right. */}
      <div className="page flex flex-col items-center gap-1 py-8 text-center text-sm text-faint md:flex-row md:justify-between md:gap-4 md:py-10 md:text-left">
        <p>
          © {new Date().getFullYear()} Em Harley · {profile.name}
        </p>
        <ul className="flex flex-wrap justify-center gap-x-6">
          {links.map(({ title, href, download }) => (
            <li key={title}>
              <a
                href={href}
                download={download}
                aria-current={href === currentPage ? 'page' : undefined}
                className="inline-flex min-h-11 items-center hover:text-accent aria-[current=page]:text-accent"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
