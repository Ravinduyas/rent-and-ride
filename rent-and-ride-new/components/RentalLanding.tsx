import Link from "next/link";
import { FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import {
  HiArrowRight,
  HiOutlineCog,
  HiOutlineCurrencyDollar,
  HiOutlineEmojiHappy,
  HiOutlineCalendar,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import PageHero from "@/components/PageHero";
import VehicleBrowser from "@/components/VehicleBrowser";
import RentalInfo from "@/components/RentalInfo";
import FaqList from "@/components/FaqList";
import StillHaveQuestions from "@/components/StillHaveQuestions";
import type { Vehicle } from "@/data/vehicles";
import type { Faq } from "@/data/content";
import { asset } from "@/lib/asset";
import { responsive, CARD_WIDTHS } from "@/lib/img";
import { whatsappLink } from "@/lib/site";
import { SECTION_OFFSET } from "@/lib/sections";

type Photo = { src: string; alt: string; position?: string };

const NEARBY_AREAS = ["Weligama", "Mirissa", "Midigama", "Ahangama"];

/**
 * The layout shared by the Scooter, Bike and Tuk-Tuk rental pages, from the
 * owner's plan for the scooter page: banner, why rent from us, pricing (the
 * vehicle list), longer rentals, nearby areas, driving requirements, FAQ.
 * Each page passes its own vehicle, wording and photos.
 */
export default function RentalLanding({
  noun,
  plural,
  heroTitle,
  heroIntro,
  heroImage,
  heroPosition,
  heroClearHeader = false,
  vehicles,
  longTermPhoto,
  nearbyPhotos,
  permitPhoto,
  drivingPhrase,
  faqs,
}: {
  /** Lower case, as it reads mid-sentence: "scooter", "bike", "tuk tuk". */
  noun: string;
  /** "scooters", "bikes", "tuk tuks". */
  plural: string;
  heroTitle: React.ReactNode;
  heroIntro: string;
  heroImage: string;
  heroPosition: string;
  /** Phones: start the hero photo below the header, for photos whose
   *  subjects' faces are near the top (see PageHero clearHeader). */
  heroClearHeader?: boolean;
  vehicles: Vehicle[];
  /** One of our photos (data/photos.ts). */
  longTermPhoto: Photo;
  /** Two of our photos (data/photos.ts). */
  nearbyPhotos: Photo[];
  /** A file under public/, e.g. "/permit/permit-scooter.jpg". */
  permitPhoto: Photo;
  /** "ride a scooter", "drive a tuk tuk". */
  drivingPhrase: string;
  faqs: Faq[];
}) {
  // "Scooter", "Bike", "Tuk Tuk"
  const Noun = noun.replace(/(^|[-\s])([a-z])/g, (_, sep, c) => sep + c.toUpperCase());

  const whyRent = [
    { Icon: HiOutlineCog, title: `Well-maintained ${plural}` },
    { Icon: HiOutlineCurrencyDollar, title: "Affordable rental prices" },
    { Icon: HiOutlineEmojiHappy, title: "Friendly customer service" },
    { Icon: HiOutlineCalendar, title: "Flexible rental periods" },
    { Icon: HiOutlineLocationMarker, title: "Convenient pickup and drop-off arrangements" },
  ];

  return (
    <>
      <PageHero
        split
        clearHeader={heroClearHeader}
        title={heroTitle}
        intro={heroIntro}
        image={heroImage}
        imagePosition={heroPosition}
      />

      {/* Pricing: every vehicle with its daily price */}
      <VehicleBrowser
        id="pricing"
        title={`${Noun} Rental Pricing`}
        intro="Flexible Rental Options"
        vehicles={vehicles}
      />

      {/* Longer rentals. Phones: the note, the photo, then the offer.
          Desktop: note and photo on the left, the offer on the right. */}
      <section id="long-term" className={`container-x pb-12 md:pb-16 ${SECTION_OFFSET}`}>
        <div className="card grid overflow-hidden lg:grid-cols-2">
          <div data-reveal className="order-2 p-6 md:p-8 lg:self-center lg:p-10">
            <h2 className="h-section">Need a {Noun} for Longer?</h2>
            <p className="mt-3 text-sm leading-7 text-ink-soft md:text-[0.9375rem]">
              Whether you need a {noun} for a few days, a week or a month, get in touch with us to
              find the best rental option for your stay.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-gold">
                Contact Us
              </Link>
              <a
                href={whatsappLink(`Hi Rent & Ride! I'd like to ask about a long-term ${noun} rental.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <FaWhatsapp size={18} /> Ask for Long-Term Rental
              </a>
            </div>
          </div>
          <div data-reveal="left" className="order-1 flex flex-col">
            <p className="px-6 pb-5 pt-6 text-sm font-medium leading-7 text-ink md:px-8 md:pt-8 md:text-[0.9375rem] lg:px-10">
              Planning to stay longer in Weligama? We offer flexible {noun} rental options to suit
              your travel plans.
            </p>
            <div className="skeleton relative aspect-[4/3] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...responsive(longTermPhoto.src, CARD_WIDTHS, "(min-width: 1024px) 600px, 100vw")}
                alt={longTermPhoto.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: longTermPhoto.position }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nearby areas */}
      <section id="nearby-areas" className={`bg-white py-12 md:py-20 ${SECTION_OFFSET}`}>
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div data-reveal>
            <p className="eyebrow">Explore Nearby Areas</p>
            <h2 className="h-section mt-2">Explore the South Coast by {Noun}</h2>
            <p className="mt-4 text-sm leading-7 text-ink-soft md:text-[0.9375rem]">
              Enjoy the freedom of exploring the beautiful South Coast of Sri Lanka at your own
              pace. Renting a {noun} makes it easy and convenient to travel between different
              places, discover beautiful beaches, hidden spots and enjoy the coastal lifestyle
              along the way.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {NEARBY_AREAS.map((town) => (
                <li
                  key={town}
                  className="flex items-center gap-2 rounded-full border border-gold-line bg-gold-soft px-4 py-2 text-sm font-medium text-ink"
                >
                  <FaMapMarkerAlt className="text-[#D9BE6C]" size={13} />
                  {town}
                </li>
              ))}
            </ul>
          </div>
          <ul data-reveal-stagger className="grid grid-cols-2 gap-3 sm:gap-4">
            {nearbyPhotos.map((p) => (
              <li key={p.src} className="skeleton aspect-[4/5] overflow-hidden rounded-2xl border border-line/70 shadow-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  {...responsive(p.src, CARD_WIDTHS, "(min-width: 1024px) 300px, 50vw")}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  style={{ objectPosition: p.position }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Driving requirements */}
      <section id="driving-requirements" className={`py-12 md:py-20 ${SECTION_OFFSET}`}>
        <div className="container-x grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12">
          <div
            data-reveal="left"
            className="skeleton mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-line shadow-lift"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(permitPhoto.src)}
              alt={permitPhoto.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
              style={{ objectPosition: permitPhoto.position }}
            />
          </div>
          <div data-reveal>
            <h2 className="h-section">Driving Requirements for Tourists in Sri Lanka</h2>
            <p className="mt-4 text-sm leading-7 text-ink-soft md:text-[0.9375rem]">
              Planning to {drivingPhrase} during your stay in Sri Lanka? Make sure you have the
              required driving documents before getting on the road.
            </p>
            <div className="mt-6 rounded-2xl border border-gold-line bg-gold-soft/75 p-6">
              <h3 className="font-semibold text-ink">Need Help with Your Sri Lankan Driving Permit?</h3>
              <p className="mt-2 text-sm leading-7 text-ink-soft">
                We offer driving permit assistance for tourists visiting Sri Lanka, helping you
                arrange the required documents for your journey.
              </p>
              <Link href="/sri-lanka-driving-permit" className="btn-gold mt-5">
                Get Your Driving Permit <HiArrowRight />
              </Link>
              <p className="mt-2 text-xs text-ink-muted">Learn more about our permit service.</p>
            </div>
          </div>
        </div>
      </section>

      <RentalInfo bannerOnly />

      {/* Why rent from us, just before the FAQ. */}
      <section id="why-rent" className={`container-x pb-12 md:pb-20 ${SECTION_OFFSET}`}>
        <h2 data-reveal className="h-section">Why Rent a {Noun} from Rent &amp; Ride?</h2>
        <ul data-reveal-stagger className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {whyRent.map(({ Icon, title }) => (
            <li key={title} className="card flex items-center gap-4 p-5 lg:flex-col lg:items-start lg:gap-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold">
                <Icon size={22} />
              </span>
              <h3 className="text-sm font-semibold leading-snug text-ink lg:mt-4">{title}</h3>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section id="faq" className={`bg-white py-12 md:py-20 ${SECTION_OFFSET}`}>
        <div className="container-x max-w-3xl">
          <h2 data-reveal className="h-section">FAQ</h2>
          <div className="mt-6">
            <FaqList items={faqs} />
          </div>
          <StillHaveQuestions className="mt-8" />
        </div>
      </section>
    </>
  );
}
