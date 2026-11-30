// Tailwind class lists shared by elements that look the same in several places.

const buttonBase =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-[0.95rem] font-medium whitespace-nowrap transition-colors'

export const buttonStyles = {
  primary: `${buttonBase} border-accent bg-accent text-ink hover:bg-accent-hover`,
  secondary: `${buttonBase} border-accent/35 text-snow hover:border-accent`,
  /** Reads as an inline link, for a quiet secondary prompt. */
  text: 'inline-flex min-h-11 items-center gap-1 text-accent underline underline-offset-4 hover:text-snow',
}

/**
 * Full-width band that fits one screen below the nav (without stretching to
 * fill it), with a top rule and a soft glow so every section has a clear start.
 */
export const sectionBandStyles =
  'screen-fit border-t border-line bg-[linear-gradient(to_bottom,var(--color-band),transparent_240px)]'

/** Section heading type, shared by pages that build their own header. */
export const headingStyles =
  'font-serif text-[length:clamp(2rem,min(4.6vw,7vh),3.6rem)] leading-[1.1] font-bold'

/** Space under a section heading, tighter on short screens. */
export const headingGapStyles = 'mb-[clamp(1.25rem,4.5vh,3rem)]'

export const textLinkStyles =
  'text-accent underline underline-offset-4 hover:text-snow'

/** Translucent bordered panel used for cards. */
export const panelStyles = 'rounded-2xl border border-line bg-surface'
