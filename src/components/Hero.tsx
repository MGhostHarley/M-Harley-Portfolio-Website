import { profile } from '../data/profile'
import PhotoCarousel from './PhotoCarousel'
import SocialLinks from './SocialLinks'
import { ContactButton } from './ContactDialog'
import { experiences } from '../data/experience'
import { buttonStyles } from './styles'

const current = experiences[0]
const city = profile.location.split(',')[0]

export default function Hero() {
  // Text on either side of the highlight keeps its spaces, e.g. "Michael " + "".
  const [beforeHighlight, afterHighlight] = profile.name.split(
    profile.highlightedName,
  )
  return (
    // Phones: one centered column with the photo on top. Wider: text beside the photo.
    <header
      id="home"
      className="page flex flex-1 flex-col items-center justify-center gap-[clamp(0.75rem,2.5vh,2rem)] py-[clamp(0.75rem,3vh,4rem)] text-center md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:content-center md:items-center md:gap-16 md:text-left"
    >
      {/* A size container, so the name can scale to stay on one line. */}
      <div className="@container flex w-full min-w-0 flex-col md:block">
        {/* Smaller on phones, highlight included, so the column fits one screen. */}
        <h1 className="mb-[clamp(0.5rem,2vh,1rem)] font-serif text-[length:min(clamp(2.4rem,min(6vw,9vh),4.6rem),10.5cqi)] leading-[1.08] font-bold whitespace-nowrap max-md:mb-5 max-md:text-[length:min(2rem,8.5cqi)]">
          {beforeHighlight}
          <span className="inline-block px-3.5 pb-2.5 bg-brush text-shadow-[0_2px_6px_var(--color-ink)] max-md:px-2 max-md:pb-1.5">
            {profile.highlightedName}
          </span>
          {afterHighlight}
        </h1>
        {/* Phones: an eyebrow above the name; the Now bar carries the company. */}
        <p className="mb-[clamp(0.75rem,2.5vh,1.5rem)] max-w-[48rem] font-mono text-sm leading-relaxed font-medium tracking-[0.12em] text-pretty text-accent uppercase max-md:-order-1 max-md:mb-2">
          {current.title}
          <span className="max-md:hidden">
            {' '}
            at {current.company}, {city}
          </span>
        </p>
        <p className="mb-[clamp(0.25rem,1.5vh,1rem)] text-[length:clamp(1.1rem,min(1.6vw,2.8vh),1.25rem)] leading-relaxed text-snow max-md:hidden">
          Most people call me{' '}
          <strong className="font-semibold">{profile.preferredName}</strong>.
        </p>
        {/* Phones skip the intro to keep the column uncluttered. */}
        <p className="mb-[clamp(1rem,3.5vh,2rem)] max-w-[36em] text-[length:clamp(1rem,min(1.5vw,2.6vh),1.2rem)] leading-relaxed text-body max-md:hidden">
          {profile.introduction}
        </p>
        {/* Smaller on narrow phones so both buttons share one row. */}
        <div className="flex flex-wrap gap-3.5 max-md:justify-center max-sm:gap-2 max-sm:*:px-4 max-sm:*:text-sm">
          <a className={buttonStyles.primary} href="/case-studies/">
            Read case studies <span aria-hidden="true">→</span>
          </a>
          <ContactButton label="Get in touch" variant="secondary" />
        </div>
        <SocialLinks className="mt-[clamp(0.75rem,3vh,1.75rem)] max-md:justify-center md:short:hidden" />
      </div>
      <PhotoCarousel />
    </header>
  )
}
