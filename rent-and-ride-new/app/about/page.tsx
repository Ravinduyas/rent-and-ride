import Link from "next/link";
import { HiOutlineUserGroup, HiOutlineShieldCheck, HiOutlineEmojiHappy, HiArrowRight } from "react-icons/hi";
import PageHero from "@/components/PageHero";
import { PalmMark } from "@/components/Logo";
import { GALLERY } from "@/data/content";
import { REAL } from "@/data/photos";
import { responsive, CARD_WIDTHS } from "@/lib/img";
import { asset } from "@/lib/asset";

const VALUES = [
  { Icon: HiOutlineUserGroup, title: "Local Team", body: "Born and raised on the south coast." },
  { Icon: HiOutlineShieldCheck, title: "Reliable Vehicles", body: "Serviced and checked before every rental." },
  { Icon: HiOutlineEmojiHappy, title: "Friendly Support", body: "A real person on WhatsApp, day and night." },
];

/** What we offer, each linking to its page. `photo` is one of our photos
 * (data/photos.ts) or, ending in .jpg, a single file under public/. */
const SERVICES = [
  {
    title: "Scooter Rentals",
    href: "/scooter-rental-weligama",
    photo: REAL.ridersRedScooters,
    position: "center 55%",
    alt: "Two riders on red scooters on a palm-lined road",
  },
  {
    title: "Motorbike Rentals",
    href: "/bike-rental-weligama",
    photo: REAL.riderPalms,
    position: "center 50%",
    alt: "A rider on a black motorbike by the sea, palm trees behind",
  },
  {
    title: "Tuk-Tuk Rentals",
    href: "/tuk-tuk-rental-weligama",
    photo: REAL.tuktukBeachTrio,
    position: "center 50%",
    alt: "Three friends with a blue tuk-tuk on a sandy beach",
  },
  {
    title: "Driving Permit Assistance",
    href: "/sri-lanka-driving-permit",
    photo: "/permit/permit-sign.jpg",
    position: "center 35%",
    alt: "A traveler with an issued Sri Lankan driving permit beside the Rent & Ride sign",
  },
];

export const metadata = {
  title: "About Us — Rent & Ride Weligama",
  description:
    "Explore Sri Lanka, your way. Rent & Ride is your local travel partner in Weligama, with reliable scooters, bikes and tuk-tuks and friendly local support.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        split
        clearHeader
        title={<>Explore Sri Lanka, <span className="whitespace-nowrap">Your Way.</span></>}
        subtitle="Your Local Travel Partner in Weligama, Sri Lanka."
        intro="Discover the freedom of exploring Sri Lanka with reliable rides and friendly local support."
        image={REAL.customersInShop}
        imagePosition="center 22%"
      />

      <section className="container-x grid items-center gap-10 py-10 md:py-16 lg:grid-cols-2">
        <div data-reveal="left">
          <h2 className="h-section">A Little About Us</h2>
          <div className="lead mt-4 space-y-4">
            <p>
              Rent &amp; Ride Weligama is a locally operated vehicle rental service
              based in the heart of Sri Lanka&apos;s Southern Coast.
            </p>
            <p>
              We help travellers explore the area at their own pace by providing
              convenient scooter, motorbike and tuk-tuk rentals.
            </p>
            <p>
              Our focus is on friendly customer service, well-maintained vehicles
              and making every rental experience simple and enjoyable.
            </p>
          </div>
          <p className="mt-6 flex items-center gap-2 font-script text-3xl text-gold-deep">
            See you on the road! <PalmMark className="h-7 w-7 text-gold" />
          </p>
        </div>

        <div data-reveal="right" className="skeleton relative rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...responsive(REAL.shopFleet, [...CARD_WIDTHS, 1280], "(min-width: 1024px) 600px, 100vw")}
            loading="lazy"
            decoding="async"
            alt="Inside the Rent & Ride shop: scooters and a motorbike ready to go"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift"
          />
        </div>
      </section>

      {/* The founder, in their own words. */}
      <section className="bg-white py-12 md:py-20">
        <div className="container-x">
          <figure
            data-reveal
            className="card mx-auto grid max-w-4xl items-center gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:gap-10 md:p-10"
          >
            <div className="skeleton relative mx-auto h-32 w-32 overflow-hidden rounded-full ring-4 ring-gold-line/50 md:h-44 md:w-44">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/photos/founder-kanishka.jpg")}
                alt="Kanishka, founder of Rent & Ride Weligama"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="h-section">A Warm Welcome from Weligama</h2>
              <blockquote className="lead mt-4 space-y-4 text-ink-soft">
                <p className="text-lg font-medium leading-relaxed text-ink md:text-xl">
                  &ldquo;I&apos;m Kanishka, the founder of Rent &amp; Ride Weligama.&rdquo;
                </p>
                <p>
                  Based in the heart of Sri Lanka&apos;s southern coast, I&apos;m passionate
                  about helping travellers discover the freedom and beauty of this
                  wonderful destination by offering convenient vehicle rentals,
                  friendly service and personal local support.
                </p>
                <p>Our goal is simple: to make your journey comfortable, easy and memorable.</p>
              </blockquote>
              <figcaption className="mt-5 font-script text-2xl text-gold-deep">
                Kanishka, Founder
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* Our services: two by two on phones and tablets, one row on desktop. */}
      <section className="container-x py-12 md:py-20">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow">Our Services</p>
          <h2 className="h-section mt-2">What We Offer</h2>
          <p className="lead mt-3">
            Discover convenient ways to explore Weligama and Sri Lanka&apos;s beautiful southern coast.
          </p>
        </div>
        <ul data-reveal-stagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {SERVICES.map(({ title, href, photo, position, alt }) => (
            <li key={title}>
              <Link href={href} className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift">
                <div className="skeleton relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    {...(photo.endsWith(".jpg")
                      ? { src: asset(photo) }
                      : responsive(photo, CARD_WIDTHS, "(min-width: 1024px) 300px, 50vw"))}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    style={{ objectPosition: position }}
                  />
                </div>
                <h3 className="flex flex-1 items-center justify-between gap-2 p-3 text-sm font-semibold text-ink sm:p-4 sm:text-base">
                  {title}
                  <HiArrowRight className="shrink-0 text-gold transition group-hover:translate-x-0.5" size={16} />
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x pb-12 md:pb-20">
        <ul data-reveal-stagger className="grid gap-3 sm:grid-cols-3 sm:gap-5">
          {VALUES.map(({ Icon, title, body }) => (
            <li key={title} className="card flex flex-col items-center p-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft text-gold">
                <Icon size={24} />
              </span>
              <h2 className="mt-3 text-sm font-semibold text-ink">{title}</h2>
              <p className="mt-1 text-xs text-ink-muted">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <h2 data-reveal className="h-section">Gallery</h2>
          <ul data-reveal-stagger className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {GALLERY.map((g, i) => (
              <li
                key={g.src}
                className={`skeleton overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2" : "aspect-square"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...responsive(g.src, CARD_WIDTHS, i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw")} alt={g.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
