import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import ServiceAreaMap from "@/components/ServiceAreaMap";import Social from "@/components/Social";
import { SITE } from "@/lib/site";
import { REAL } from "@/data/photos";

export const metadata = {
  title: "Contact — Rent & Ride Weligama",
  description: "WhatsApp, call, email or visit Rent & Ride in Weligama. Open daily 7am – 9pm.",
};

export default function ContactPage() {
  const details = [
    { Icon: FaPhoneAlt, lines: [SITE.phoneDisplay, "(WhatsApp)"], href: SITE.phoneHref },
    { Icon: FaMapMarkerAlt, lines: [...SITE.address], href: SITE.mapsUrl },
    { Icon: FaClock, lines: [SITE.hours, `(${SITE.hoursNote})`] },
    { Icon: FaEnvelope, lines: [SITE.email], href: `mailto:${SITE.email}` },
  ];

  return (
    <>
      {/* The shop entrance, so visitors recognise it when they arrive. */}
      <PageHero
        title="Get in Touch"
        intro="We're here to help you plan your ride."
        image={REAL.shopEntrance}
        imagePosition="center 45%"
      />

      <section className="container-x grid gap-8 py-10 md:py-16 lg:grid-cols-[1fr_1.15fr]">
        {/* Desktop: the details stay in view (below the 72px header) while the
            taller form + map column scrolls past, and let go at its end.
            self-start stops the grid stretching it, which would leave it
            nothing to stick within. */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ul data-reveal-stagger className="space-y-5">
            {details.map(({ Icon, lines, href }) => {
              const body = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-soft text-[#D9BE6C]">
                    <Icon size={15} />
                  </span>
                  <span className="text-sm leading-6 text-ink-soft">
                    {lines.map((l) => (
                      <span key={l} className="block break-all first:font-medium first:text-ink">{l}</span>
                    ))}
                  </span>
                </>
              );
              return (
                <li key={lines[0]}>
                  {href ? (
                    <a
                      href={href}
                      // The map link opens Google Maps in a new tab; tel: and
                      // mailto: hand off to the phone/mail app as usual.
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex min-h-11 gap-4 transition hover:opacity-80"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex gap-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div data-reveal>
            <h2 className="mt-10 text-sm font-semibold text-ink">Follow Us</h2>
            <Social className="mt-3" />
          </div>
        </div>

        <div data-reveal="right" className="space-y-6">
          <ContactForm />
          <div className="skeleton overflow-hidden rounded-xl border border-line">
            <iframe
              src={SITE.mapsEmbed}
              title="Rent & Ride Weligama on Google Maps"
              className="h-64 w-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>

      {/* Service areas: the towns we cover, with a map of that stretch of coast. */}
      <section className="container-x pb-12 md:pb-20">
        <div data-reveal className="card grid gap-6 overflow-hidden p-6 md:p-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className="h-section">Service Areas</h2>
            <p className="lead mt-2">
              We serve riders all along the South Coast, from Ahangama to Mirissa.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {SITE.serviceAreas.map(({ name: town }) => (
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
          <ServiceAreaMap places={SITE.serviceAreas} mapsUrl={SITE.mapsUrl} className="rounded-xl border border-line" />
        </div>
      </section>
    </>
  );
}
