import { PAGE_HERO } from "@/data/content";
import { asset } from "@/lib/asset";
import { responsive, HERO_WIDTHS } from "@/lib/img";

/**
 * Banner used at the top of every inner page: the photo at full colour with a
 * dark scrim on the left (not a white fade, which washes the photo out) and
 * white text over it.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  intro,
  image = PAGE_HERO,
  imagePosition = "center 75%",
  split = false,
  clearHeader = false,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  /** A subheading under the title, as an h2. */
  subtitle?: string;
  intro?: string;
  image?: string;
  /** CSS object-position, so each photo's subject stays in the band. */
  imagePosition?: string;
  /** Phones/tablets: the photo as its own strip at the top, fading into
   * white, with dark text below it (the home hero's layout). Desktop keeps
   * the dark banner with white text over the photo. */
  split?: boolean;
  /** Split layout only: on phones/tablets start the photo below the header
   * (a dark band sits behind the header instead), for photos whose subjects'
   * faces are at the very top and would be hidden under it. */
  clearHeader?: boolean;
  children?: React.ReactNode;
}) {
  const isDirectFile = /\.(?:jpe?g|png|webp|avif)$/i.test(image);

  if (split) {
    return (
      <section className="relative isolate overflow-hidden bg-white lg:bg-ink">
        {/* The strip starts under the header, which floats over the photo. */}
        <div
          className={`hero-photo-split relative overflow-hidden lg:absolute lg:inset-0 lg:-z-20 lg:h-auto lg:bg-transparent ${
            clearHeader ? "h-[31rem] bg-ink sm:h-[36rem]" : "h-[25rem] sm:h-[30rem]"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...(isDirectFile ? { src: asset(image) } : responsive(image, HERO_WIDTHS, "100vw"))}
            fetchPriority="high"
            loading="eager"
            alt=""
            className={`hero-img absolute inset-x-0 bottom-0 w-full object-cover lg:top-0 lg:h-full ${
              clearHeader ? "top-[6.125rem] h-[calc(100%-6.125rem)]" : "top-0 h-full"
            }`}
            style={{ objectPosition: imagePosition }}
          />
          {/* Desktop: darken the left, where the white text sits. */}
          <div className="absolute inset-0 hidden bg-gradient-to-r from-black/70 via-black/35 to-transparent lg:block" />
        </div>

        <div className="container-x pb-10 pt-1 sm:pb-14 sm:pt-2 lg:pb-24 lg:pt-[10.5rem]">
          <div className="hero-intro max-w-xl">
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold lg:text-gold-line lg:[text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
                {eyebrow}
              </p>
            )}
            <h1 className="text-[2.125rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.5rem] lg:text-[2.75rem] lg:leading-tight lg:text-white lg:[text-shadow:0_2px_14px_rgba(0,0,0,0.45)]">
              {title}
            </h1>
            {subtitle && (
              <h2 className="mt-3 text-lg font-semibold leading-snug text-gold sm:text-xl lg:text-gold-line lg:[text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
                {subtitle}
              </h2>
            )}
            {intro && (
              <p className="lead mt-4 max-w-lg !text-ink-soft lg:max-w-md lg:!text-white/90 lg:[text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
                {intro}
              </p>
            )}
            {children}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...(isDirectFile ? { src: asset(image) } : responsive(image, HERO_WIDTHS, "100vw"))}
        fetchPriority="high"
        loading="eager"
        alt=""
        className="hero-img absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ objectPosition: imagePosition }}
      />
      {/* Phones: the text spans the whole banner, so darken it evenly. Wider
          screens: darken only the left, where the text sits. */}
      <div className="absolute inset-0 -z-10 bg-black/55 md:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-black/70 via-black/35 to-transparent md:block" />

      {/* The top padding includes the header, which sits over the banner:
          6rem with its quick-links row below desktop, 4.5rem on desktop. */}
      <div className="container-x pb-12 pt-[9rem] md:pb-20 md:pt-[11rem] lg:pb-24 lg:pt-[10.5rem]">
        <div className="hero-intro max-w-xl">
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold-line [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.45)] md:text-[2.75rem]">
            {title}
          </h1>
          {subtitle && (
            <h2 className="mt-3 text-lg font-semibold leading-snug text-gold-line [text-shadow:0_1px_8px_rgba(0,0,0,0.5)] md:text-xl">
              {subtitle}
            </h2>
          )}
          {intro && <p className="lead mt-4 max-w-md !text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
