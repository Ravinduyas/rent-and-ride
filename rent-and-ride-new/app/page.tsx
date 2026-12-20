import Link from "next/link";
import { FaPlay } from "react-icons/fa";
import { FaHelmetSafety } from "react-icons/fa6";
import { HiArrowRight, HiOutlineCog, HiOutlineSupport } from "react-icons/hi";
import { MdOutlineTwoWheeler } from "react-icons/md";
import { RiFileList3Line } from "react-icons/ri";
import { SiTripadvisor } from "react-icons/si";
import VehicleCard from "@/components/VehicleCard";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import YouTubeShorts from "@/components/YouTubeShorts";
import { SHORTS, YOUTUBE_SHORTS } from "@/data/shorts";
import { TripadvisorBubbles } from "@/components/ReviewCard";
import ReviewSlider from "@/components/ReviewSlider";
import ReviewDeck from "@/components/ReviewDeck";
import SocialCards from "@/components/SocialCards";
import { FEATURED } from "@/data/vehicles";
import { REVIEWS, HOME_GALLERY, HERO_SLIDES } from "@/data/content";
import HeroSlider from "@/components/HeroSlider";
import DroneVideos from "@/components/DroneVideos";
import { REAL } from "@/data/photos";
import { SITE } from "@/lib/site";
import { responsive, CARD_WIDTHS } from "@/lib/img";

const FEATURES = [
  { Icon: MdOutlineTwoWheeler, title: "Wide Range", sub: "of Vehicles" },
  { Icon: FaHelmetSafety, title: "Free Helmets", sub: "With every rental" },
  { Icon: RiFileList3Line, title: "Driving Permit", sub: "Assistance" },
  { Icon: HiOutlineCog, title: "Well Maintained", sub: "Checked before every ride" },
  { Icon: HiOutlineSupport, title: "24/7 Support", sub: "Day or night on WhatsApp" },
];

export default function Home() {
  return (
    <>
      {/* Hero: one screen tall on every device (.hero-screen in globals.css),
          with the feature strip below peeking up from the bottom edge. */}
      <section className="hero-screen relative isolate flex flex-col overflow-hidden bg-white">
        {/* Phones/tablets: the photo is its own strip at the top, fading into
            white, with the text below it — text laid over a busy photo on a
            narrow screen was hard to read and hid the photo anyway.
            The strip grows to fill whatever height the text leaves, so the
            hero fits the screen exactly.
            Desktop: the photo fills the right ~62% behind the layout and
            dissolves into the white behind the heading. Masks: globals.css. */}
        <div className="hero-photo relative min-h-[26rem] flex-1 md:min-h-[32rem] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:-z-20 lg:min-h-0 lg:w-[62%] lg:flex-none">
          {/* Crossfading slideshow: the first photo is in the page from the
              start; the others load once the page has settled. */}
          <HeroSlider slides={HERO_SLIDES} />
          <p
            aria-hidden
            // Below the faces and above the fade into white, over the riders' bodies.
            className="pointer-events-none absolute right-4 top-[52%] rotate-[-6deg] text-right font-slogan text-[1.375rem] leading-[1.1] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] sm:right-8 sm:text-3xl lg:hidden"
          >
            Your next adventure
            <br />
            starts here
          </p>
        </div>

        {/* Desktop: this block takes the full height and centres the text,
            leaving room at the bottom for the overlapping feature strip. */}
        <div className="container-x relative pb-16 pt-1 sm:pb-24 sm:pt-4 md:pb-28 lg:flex lg:flex-1 lg:items-center lg:pb-24 lg:pt-[7rem]">
          <div data-reveal="right" style={{ "--reveal-delay": "600ms" } as React.CSSProperties} className="pointer-events-none absolute right-8 top-28 hidden 2xl:block">
            <p className="rotate-[-6deg] font-slogan text-[2rem] leading-[1.1] text-white drop-shadow-md">
              Your next
              <br />
              adventure
              <br />
              starts here
            </p>
          </div>

          {/* CSS-only entrance (see .hero-intro): the headline must not wait
              for JavaScript to download before it can appear. */}
          <div className="hero-intro max-w-xl">
            <p className="eyebrow normal-case tracking-[0.04em]">Bike, Scooters &amp; Tuk Tuk Rental in Weligama, Sri Lanka</p>
            <h1 className="mt-3 text-[2.125rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-[2.5rem] md:mt-4 md:text-5xl lg:text-[3.35rem]">
              Rent Your Ride
              <br />
              <span className="text-gold">Discover your Sri Lanka.</span>
            </h1>
            <p className="lead mt-4 max-w-lg text-ink-soft sm:mt-5">
              Explore the beauty of Sri Lanka of your own pace with Rent &amp; Ride Weligama.
              Choose from our range of well-maintained Vehicles and friendly Local support to
              make your journey across the island more convenient.
            </p>
            <Link href="/book" className="btn-gold mt-5 min-h-12 px-6 sm:mt-6">
              Book Now <HiArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature strip, overlapping the hero. Part of the first screen, so it
          animates in with the hero on load (CSS, .hero-features) rather than
          waiting for a scroll reveal. */}
      <section className="container-x relative z-10 -mt-10 sm:-mt-[4.5rem] md:-mt-16">
        {/* Phones: one endless row that drifts on its own (the list is doubled
            and slid by exactly half, so it loops with no jump). */}
        <div className="hero-features-card card overflow-hidden sm:hidden" role="region" aria-label="Why choose us">
          <ul className="feature-marquee flex w-max">
            {[...FEATURES, ...FEATURES].map(({ Icon, title, sub }, i) => (
              <li
                key={i}
                aria-hidden={i >= FEATURES.length || undefined}
                className="flex shrink-0 items-center gap-3 border-r border-line px-5 py-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold">
                  <Icon size={22} />
                </span>
                <span className="whitespace-nowrap">
                  <span className="block text-[0.8125rem] font-semibold leading-snug text-ink">{title}</span>
                  <span className="block text-xs leading-snug text-ink-muted">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="hero-features card hidden sm:grid sm:grid-cols-5 sm:divide-x sm:divide-line">
          {FEATURES.map(({ Icon, title, sub }) => (
            <li
              key={title}
              className="flex flex-col items-center px-2 py-6 text-center lg:px-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold sm:h-12 sm:w-12">
                <Icon size={22} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.8125rem] font-semibold leading-snug text-ink sm:mt-3">{title}</span>
                <span className="block text-xs leading-snug text-ink-muted">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Drone footage of the coast */}
      <section className="container-x pt-12 md:pt-20">
        <div data-reveal>
          <p className="eyebrow">Drone footage</p>
          <h2 className="h-section mt-1">Real Adventures, Real Experiences</h2>
          <p className="lead mt-1 hidden sm:block">
            Beaches, bays and coastal roads around Weligama — all within easy reach of our shop.
          </p>
        </div>
        <div className="mt-6 md:mt-8">
          <DroneVideos />
        </div>
      </section>

      {/* Featured vehicles */}
      <section className="container-x py-12 md:py-20">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="h-section">Featured Vehicles</h2>
            <p className="lead mt-1 hidden sm:block">
              Our most popular scooters, bikes and tuk-tuks — perfect for exploring the South Coast.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-gold-deep">
            <Link href="/scooter-rental-weligama" className="inline-flex min-h-11 items-center gap-1 hover:underline">
              Scooters <HiArrowRight />
            </Link>
            <Link href="/bike-rental-weligama" className="inline-flex min-h-11 items-center gap-1 hover:underline">
              Bikes <HiArrowRight />
            </Link>
            <Link href="/tuk-tuk-rental-weligama" className="inline-flex min-h-11 items-center gap-1 hover:underline">
              Tuk-Tuks <HiArrowRight />
            </Link>
          </div>
        </div>

        {/* Phones/tablets: photo-led swipe cards. Desktop: five compact cards. */}
        <div className="mt-5 lg:hidden">
          <FeaturedCarousel vehicles={FEATURED} />
        </div>
        <ul data-reveal-stagger className="mt-8 hidden grid-cols-5 gap-4 lg:grid">
          {FEATURED.map((v) => (
            <li key={v.slug}>
              <VehicleCard vehicle={v} compact />
            </li>
          ))}
        </ul>
      </section>

      {/* Explore band + video */}
      <section className="container-x grid gap-5 lg:grid-cols-[2fr_1fr]">
        <div data-reveal="left" className="skeleton relative isolate flex min-h-[230px] sm:min-h-[260px] items-center overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...responsive(REAL.scooterByTheSea, [...CARD_WIDTHS, 1280], "(min-width: 1024px) 800px, 100vw")} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_72%]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/50 to-transparent" />
          <div className="max-w-md p-6 text-white sm:p-8 md:p-10">
            <h2 className="text-2xl font-semibold md:text-3xl">Explore the South Coast</h2>
            <p className="mt-3 text-sm leading-7 text-white/85">
              Discover beautiful beaches scenic coastal roads and local attractions in
              Weligama, Mirissa, Midigama and Ahangama. Enjoy the freedom to explore these beautiful
              destinations at your own pace.
            </p>
            <Link href="/about" className="btn-gold mt-6">
              Explore Routes <HiArrowRight />
            </Link>
          </div>
        </div>

        <a
          href={YOUTUBE_SHORTS}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="right"
          className="skeleton group relative isolate flex min-h-[200px] items-center sm:min-h-[260px] justify-center overflow-hidden rounded-2xl"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...responsive(REAL.tuktukHillRoad, CARD_WIDTHS, "(min-width: 1024px) 400px, 100vw")} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_58%] transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 -z-10 bg-ink/35" />
          <span className="flex items-center gap-3 font-semibold text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-gold shadow-lift">
              <FaPlay className="ml-1" />
            </span>
            Watch Our Video
          </span>
        </a>
      </section>

      {/* Reviews */}
      <section className="container-x py-12 md:py-20">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="h-section">What Our Guests Say</h2>
            <p className="lead mt-1">Real reviews from travelers who rode with us.</p>
          </div>
          <a href={SITE.reviews.tripadvisor} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-sm font-medium text-ink">
            <SiTripadvisor className="text-[#00AF87]" size={20} /> Tripadvisor <TripadvisorBubbles />
          </a>
        </div>

        {/* Phones: a swipeable deck of cards. Larger screens: the drifting row. */}
        <div className="sm:hidden">
          <ReviewDeck reviews={REVIEWS} />
        </div>
        <div className="hidden sm:block">
          <ReviewSlider reviews={REVIEWS} />
        </div>

        <div data-reveal className="mt-6 grid gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          <Link href="/reviews" className="btn-gold">
            See More Reviews <HiArrowRight />
          </Link>
          <a href={SITE.reviews.tripadvisor} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <SiTripadvisor className="text-[#00AF87]" size={18} /> Tripadvisor
          </a>
        </div>
      </section>

      {/* YouTube Shorts: thumbnails only until one is tapped */}
      <section className="container-x pb-12 md:pb-20">
        <div data-reveal className="flex items-end justify-between gap-3">
          <div>
            <h2 className="h-section">Ride Along With Us</h2>
            <p className="lead mt-1">Short videos from our riders on the roads around Weligama.</p>
          </div>
        </div>
        <div data-reveal className="mt-6 sm:mt-8">
          <YouTubeShorts shorts={SHORTS} />
        </div>
      </section>

      {/* Follow our journey */}
      <section className="bg-white py-12 md:py-20">
        <div className="container-x">
          <div data-reveal>
            <h2 className="h-section">Follow Our Journey</h2>
            <p className="lead mt-1">See real moments, travelers, and more.</p>
          </div>

          <div className="mt-6 sm:mt-8">
            <SocialCards />
          </div>

          <ul data-reveal-stagger className="mt-8 grid grid-cols-3 gap-2 sm:mt-10 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
            {HOME_GALLERY.map((g, i) => (
              // Always two even rows: six on phones (3 across), eight on tablets (4
              // across), twelve from lg up (6 across).
              <li key={g.src} className={`skeleton aspect-square overflow-hidden rounded-lg sm:rounded-xl ${i >= 8 ? "hidden lg:block" : i >= 6 ? "hidden sm:block" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...responsive(g.src, [240, 400, 600], "(min-width: 1024px) 200px, (min-width: 640px) 25vw, 33vw")} alt={g.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
