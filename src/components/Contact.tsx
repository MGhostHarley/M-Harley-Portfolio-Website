import { ContactButton } from './ContactDialog'
import SocialLinks from './SocialLinks'
import { headingStyles, lastSectionBandStyles, textLinkStyles } from './styles'

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={lastSectionBandStyles}
    >
      <div className="page grid items-center gap-[clamp(1.5rem,4vh,2.5rem)] rounded-3xl border border-line bg-surface p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:p-[clamp(2rem,6vh,3.5rem)]">
        <div>
          <h2 id="contact-heading" className={`mb-4 ${headingStyles}`}>
            Let's talk
          </h2>
          <p className="text-lg text-muted">
            Hiring for a senior role, or working on a hard data problem? I'd
            like to hear about it.
          </p>
          <p className="mt-4 text-muted">
            Quick question first? It may already be in the{' '}
            <a className={textLinkStyles} href="/faq/">
              FAQ
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col items-start gap-6 md:items-end">
          <ContactButton />
          {/* Short screens: already in the hero, so make room for the footer. */}
          <SocialLinks className="short:hidden" />
        </div>
      </div>
    </section>
  )
}
