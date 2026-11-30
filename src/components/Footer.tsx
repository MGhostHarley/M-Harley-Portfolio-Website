import { profile, resumeUrl } from '../data/profile'

const links = [
  { title: 'Case studies', href: '/case-studies/' },
  { title: 'FAQ', href: '/faq/' },
  { title: 'Resume', href: resumeUrl, download: true },
]

/** Case studies and FAQ live here and in the sections they extend, not the nav. */
export default function Footer({ currentPage }: { currentPage?: string }) {
  return (
    <footer className="relative z-1 border-t border-line">
      <div className="page flex flex-wrap items-center justify-between gap-4 py-10 text-sm text-faint">
        <p>
          © {new Date().getFullYear()} Em Harley · {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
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
