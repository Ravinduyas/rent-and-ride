import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { SiTripadvisor } from "react-icons/si";
import { HiArrowRight } from "react-icons/hi";
import { SITE } from "@/lib/site";
import { REAL } from "@/data/photos";
import { responsive, CARD_WIDTHS } from "@/lib/img";

/**
 * One card per social / review profile: a photo of ours behind, the brand
 * icon, a line about what's there, and a button in the brand's colour. The
 * whole card is the link, and opens the profile in a new tab.
 */
const CARDS = [
  {
    name: "Instagram",
    text: "Follow our journey for latest updates, photos and travel moments.",
    cta: "Follow Us",
    href: SITE.social.instagram,
    photo: REAL.sunsetHelmets,
    position: "center 40%",
    icon: (
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[radial-gradient(circle_at_30%_107%,#fd5_0%,#fd5_5%,#ff543e_45%,#c837ab_90%)] text-white">
        <FaInstagram size={28} />
      </span>
    ),
    button: "bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737]",
  },
  {
    name: "Facebook",
    text: "Like our page for news, offers and customer updates.",
    cta: "Like Page",
    href: SITE.social.facebook,
    photo: REAL.scooterByTheSea,
    position: "center 70%",
    icon: (
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0866FF] text-white">
        <FaFacebookF size={24} />
      </span>
    ),
    button: "bg-[#0866FF]",
  },
  {
    name: "YouTube",
    text: "Watch our videos, vehicle tours, customer stories and more.",
    cta: "Subscribe",
    href: SITE.social.youtube,
    photo: REAL.tuktukTempleGate,
    // Tall photo in a wide card: show the band with the tuk-tuk and rider.
    position: "center 82%",
    icon: (
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#FF0000]">
        <FaYoutube size={28} />
      </span>
    ),
    button: "bg-[#FF0000]",
  },
  {
    name: "TikTok",
    text: "Short videos, real rides and life in Weligama.",
    cta: "Follow Us",
    href: SITE.social.tiktok,
    photo: REAL.coastSelfie,
    position: "center 45%",
    icon: (
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
        <FaTiktok size={24} />
      </span>
    ),
    button: "bg-black/80 ring-1 ring-white/70",
  },
  {
    name: "Google Business",
    text: "Check our reviews, photos and business updates.",
    cta: "View Profile",
    href: SITE.mapsUrl,
    photo: REAL.shopEntrance,
    position: "center 45%",
    icon: (
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
        <FcGoogle size={28} />
      </span>
    ),
    button: "bg-[#1A73E8]",
  },
  {
    name: "TripAdvisor",
    text: "See what our customers say about their experience with us.",
    cta: "View Reviews",
    href: SITE.reviews.tripadvisor,
    photo: REAL.tuktukBeachTrio,
    position: "center 55%",
    icon: (
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#34E0A1] text-black">
        <SiTripadvisor size={28} />
      </span>
    ),
    button: "bg-[#00AF87]",
  },
];

export default function SocialCards() {
  return (
    <ul data-reveal-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {CARDS.map((c) => (
        <li key={c.name}>
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.name}: ${c.cta} (opens in a new tab)`}
            className="group relative isolate flex min-h-[13.5rem] flex-col overflow-hidden rounded-2xl p-5 text-white shadow-[0_12px_30px_-14px_rgba(20,23,26,0.55)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(20,23,26,0.6)] sm:p-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              {...responsive(c.photo, CARD_WIDTHS, "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw")}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              style={{ objectPosition: c.position }}
            />
            {/* Darkens the left, where the text sits; the photo shows on the right. */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/50 to-black/5" />

            <div className="flex items-center gap-3">
              {c.icon}
              <h3 className="text-xl font-semibold [text-shadow:0_1px_8px_rgba(0,0,0,0.4)]">{c.name}</h3>
            </div>
            <p className="mb-5 mt-3 max-w-[15rem] text-sm leading-6 text-white/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]">
              {c.text}
            </p>
            <span
              className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md transition group-hover:brightness-110 ${c.button}`}
            >
              {c.cta}
              <HiArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
