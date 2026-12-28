import { FaWhatsapp } from "react-icons/fa";
import {
  HiOutlineInformationCircle,
  HiOutlineDeviceMobile,
  HiOutlineBell,
  HiOutlineSupport,
  HiOutlineShieldCheck,
} from "react-icons/hi";
import PageHero from "@/components/PageHero";
import PermitSection from "@/components/PermitSection";
import FaqList from "@/components/FaqList";
import StillHaveQuestions from "@/components/StillHaveQuestions";
import { FAQS } from "@/data/content";
import { asset } from "@/lib/asset";
import { whatsappLink } from "@/lib/site";
import { SECTION_OFFSET } from "@/lib/sections";

export const metadata = {
  title: "Sri Lanka Driving Permit for Tourists | Rent & Ride Weligama",
  description:
    "Get assistance arranging your Sri Lankan temporary driving permit. Find out the required documents, application process and how to get started with Rent & Ride Weligama.",
};

// The driving permit questions, from the main FAQ list.
const PERMIT_FAQS = FAQS.filter((f) => f.topic === "permit");

// Example photos of each document, from a customer's WhatsApp message, with
// every personal detail and face blurred (names, numbers, dates, signatures,
// machine-readable lines). Only these blurred copies are kept in the project.
const REQUIRED_DOCUMENTS: {
  num: string;
  title: string;
  description: string;
  photo: string;
  /** CSS object-position, so the readable part stays in the frame. */
  position: string;
  /** Show the whole photo, centred like a print, instead of filling the frame. */
  print?: boolean;
  alt: string;
}[] = [
  {
    num: "01",
    title: "Passport-size photograph",
    description: "A recent, clear passport style photograph of yourself.",
    photo: "/permit/document-photo.jpg",
    position: "center",
    print: true,
    alt: "Example of a passport-size photograph, blurred",
  },
  {
    num: "02",
    title: "Passport information page",
    description: "A clear photo of your passport, showing your personal details.",
    photo: "/permit/document-passport.jpg",
    position: "center 45%",
    alt: "Example of a passport information page, with the personal details blurred",
  },
  {
    num: "03",
    title: "International Driving Permit (IDP)",
    description: "A clear photo of your International Driving Permit.",
    photo: "/permit/document-idp.jpg",
    position: "center 40%",
    alt: "Example of an International Driving Permit, with the personal details blurred",
  },
];

const WHY_CHOOSE = [
  {
    Icon: HiOutlineDeviceMobile,
    title: "Simple Online Process",
    body: "Start with just three clear photos over WhatsApp — no physical paperwork needed upfront.",
  },
  {
    Icon: HiOutlineBell,
    title: "Same-Day Digital Copy",
    body: "We assist throughout the application process and provide you with a digital copy on the same day.",
  },
  {
    Icon: HiOutlineSupport,
    title: "Friendly Local Support",
    body: "A family-run team in Weligama, ready to answer your questions on WhatsApp anytime.",
  },
  {
    Icon: HiOutlineShieldCheck,
    title: "Ready for Your Ride",
    body: "Collect your permit alongside a well-maintained scooter, motorbike, or tuk-tuk with free helmets.",
  },
];

// The three introduction paragraphs, shown as Step 1, 2 and 3 under the banner.
const INTRO_STEPS = [
  "Need a Sri Lankan Temporary Driving Permit for your trip? We make the process simple and hassle-free for international visitors.",
  "No need to worry about complicated paperwork or physical document copies. Simply send us clear photos of your required documents, and we will take care of the application arrangements for you.",
  "Once your permit has been approved and issued, we provide your digital copy on the same day. The entire process is designed to be quick, easy, and convenient, so you can focus on enjoying your time in Sri Lanka.",
];

const ISSUED_PERMIT_PHOTOS = [
  {
    src: "/permit/permit-scooter-rider.jpg",
    position: "center 30%",
    alt: "Rider in sunglasses on a red scooter at Rent & Ride Weligama, holding up his Sri Lankan driving permit",
  },
  {
    src: "/permit/permit-sign.jpg",
    position: "center 20%",
    alt: "Traveler smiling with his issued AA Sri Lankan driving permit beside the Rent & Ride Weligama sign",
  },
  {
    src: "/permit/permit-shop.jpg",
    position: "center 22%",
    alt: "Customer inside Rent & Ride Weligama holding his issued Sri Lankan temporary driving permit",
  },
  {
    src: "/permit/permit-tuktuk-couple.jpg",
    position: "center 25%",
    alt: "A smiling couple in a blue tuk-tuk holding up their issued Sri Lankan driving permit",
  },
];

export default function SriLankaDrivingPermitPage() {
  return (
    <>
      <PageHero
        split
        eyebrow="Sri Lanka Driving Permit Service"
        title={<>Sri Lanka Driving Permit <br className="hidden lg:inline" />for Tourists</>}
        // An issued AA covering permit and membership card, with the customer's
        // name, numbers, photo and QR code blurred.
        image="/permit/permit-covering.jpg"
        imagePosition="center 20%"
        clearHeader
      >
        <div className="mt-6">
          <a
            href={whatsappLink("Hi Rent & Ride! I need a Sri Lankan Temporary Driving Permit for my trip.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <FaWhatsapp size={18} /> Contact us on WhatsApp
          </a>
        </div>
      </PageHero>

      <section id="do-tourists-need-a-permit" className={`bg-white py-12 md:py-20 ${SECTION_OFFSET}`}>
        <div className="container-x grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12">
          <div data-reveal>
            <h2 className="h-section">Do Tourists Need a Sri Lankan Driving Permit?</h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-ink-soft md:text-[0.9375rem]">
              <p>
                Foreign visitors who want to drive in Sri Lanka must have valid driving
                authorization that is recognised under Sri Lankan regulations.
              </p>
              <p className="rounded-xl border-l-4 border-gold bg-gold-soft/60 px-5 py-4 font-medium text-ink">
                An International Driving Permit (IDP) alone does not automatically authorize you to
                drive every type of vehicle in Sri Lanka.
              </p>
              <p>
                We help international visitors understand the requirements and arrange the necessary
                application process, making it easier to prepare for driving during their stay in
                Sri Lanka.
              </p>
            </div>
          </div>

          <div
            data-reveal="right"
            className="skeleton mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-line shadow-lift lg:ml-auto"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/permit/permit-tuktuk.jpg")}
              alt="Traveler sitting in a green tuk-tuk, holding up her issued Sri Lankan driving permit"
              loading="lazy"
              decoding="async"
              // Wide photo in a tall frame: keep her and the permit in the middle.
              className="h-full w-full object-cover object-[45%_center]"
            />
          </div>
        </div>
      </section>

      {/* The service in three steps, in the owner's words. White and with no top
          padding, so it reads as part of the section above it. */}
      <section id="about-the-service" className={`bg-white pb-12 pt-4 md:pb-20 md:pt-6 ${SECTION_OFFSET}`}>
        <h2 data-reveal className="container-x h-section">How the Driving Permit Process Works</h2>
        <ol data-reveal-stagger className="container-x mt-6 grid gap-5 md:mt-8 md:grid-cols-3">
          {INTRO_STEPS.map((text, i) => (
            <li key={i} className="card relative p-6 md:p-7">
              <p className="inline-flex rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-deep">
                Step {i + 1}
              </p>
              <p className="mt-4 text-sm leading-7 text-ink-soft md:text-[0.9375rem]">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="required-documents" className={`py-12 md:py-20 ${SECTION_OFFSET}`}>
        <div className="container-x">
          <div data-reveal>
            <p className="eyebrow">Required Documents</p>
            <h2 className="h-section mt-2">What documents do you need?</h2>
            <p className="lead mt-1 max-w-xl">
              You only need to send us photos of these three documents to get started.
            </p>
          </div>

          <ol data-reveal-stagger className="mt-6 grid gap-5 sm:mt-8 md:grid-cols-3">
            {REQUIRED_DOCUMENTS.map(({ num, title, description, photo, position, print, alt }) => (
              <li key={num} className="card relative flex flex-col overflow-hidden p-6">
                <div
                  className={`relative h-48 overflow-hidden rounded-xl md:h-44 lg:h-52 ${
                    print ? "flex items-center justify-center bg-paper" : "skeleton"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(photo)}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className={
                      print
                        ? "h-[82%] w-auto rotate-[-3deg] rounded-sm border-4 border-white shadow-lift"
                        : "absolute inset-0 h-full w-full object-cover"
                    }
                    style={{ objectPosition: position }}
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                    Example
                  </span>
                  <span
                    className={`absolute right-3 top-2 text-3xl font-semibold ${
                      print ? "text-gold-line" : "text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    {num}
                  </span>
                </div>
                <h3 className="mt-5 font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-6 text-ink-muted">{description}</p>
              </li>
            ))}
          </ol>

          <div
            data-reveal
            className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-gold-line bg-gold-soft/75 p-6 sm:mt-10 md:flex-row md:items-center md:px-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-gold shadow-sm">
                <HiOutlineInformationCircle size={22} />
              </span>
              <div>
                <p className="font-semibold text-ink">No physical documents needed to start.</p>
                <p className="mt-1 text-sm leading-6 text-ink-soft">
                  Simply send us clear photos of all three documents through WhatsApp. We will guide
                  you through the next steps.
                </p>
              </div>
            </div>
            <a
              href={whatsappLink(
                "Hi Rent & Ride! Here are photos of my documents for the Sri Lankan driving permit."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full shrink-0 md:w-auto"
            >
              <FaWhatsapp size={18} /> Send on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <PermitSection id="how-it-works" />

      <section id="why-choose" className={`py-12 md:py-20 ${SECTION_OFFSET}`}>
        <div className="container-x">
          <div data-reveal>
            <h2 className="h-section">Why Choose Rent &amp; Ride?</h2>
            <p className="lead mt-1 max-w-xl">
              Hassle-free permit support from the same local team behind your ride.
            </p>
          </div>

          <ul data-reveal-stagger className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map(({ Icon, title, body }) => (
              <li key={title} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft text-gold">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-6 text-ink-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="issued-permits" className={`bg-white py-12 md:py-20 ${SECTION_OFFSET}`}>
        <div className="container-x">
          <div data-reveal>
            <p className="eyebrow">Real Travelers</p>
            <h2 className="h-section mt-2">Get Your Sri Lanka Driving Permit with Us</h2>
            <p className="lead mt-1 max-w-xl">
              International riders collecting their Sri Lankan driving permits right here in Weligama.
            </p>
          </div>

          <ul
            data-reveal-stagger
            className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4"
          >
            {ISSUED_PERMIT_PHOTOS.map((photo) => (
              <li
                key={photo.src}
                className="skeleton aspect-[3/4] overflow-hidden rounded-2xl border border-line/70 shadow-card"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(photo.src)}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  style={{ objectPosition: photo.position }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {PERMIT_FAQS.length > 0 && (
        <section id="faq" className={`py-12 md:py-20 ${SECTION_OFFSET}`}>
          <div className="container-x max-w-3xl">
            <h2 data-reveal className="h-section">FAQ</h2>
            <div className="mt-6">
              <FaqList items={PERMIT_FAQS} />
            </div>
            <StillHaveQuestions className="mt-8" />
          </div>
        </section>
      )}
    </>
  );
}
