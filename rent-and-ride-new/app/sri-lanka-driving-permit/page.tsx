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
import { REAL } from "@/data/photos";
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

type DocKey = "photo" | "passport" | "idp";

const REQUIRED_DOCUMENTS: {
  num: string;
  key: DocKey;
  title: string;
  description: string;
}[] = [
  {
    num: "01",
    key: "photo",
    title: "Passport-size photograph",
    description: "A recent, clear passport style photograph of yourself.",
  },
  {
    num: "02",
    key: "passport",
    title: "Passport information page",
    description: "A clear photo of your passport, showing your personal details.",
  },
  {
    num: "03",
    key: "idp",
    title: "International Driving Permit (IDP)",
    description: "A clear photo of your International Driving Permit.",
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

function DocumentIllustration({ kind }: { kind: DocKey }) {
  if (kind === "photo") {
    return (
      <svg viewBox="0 0 120 90" className="h-24 w-32" aria-hidden>
        <rect x="28" y="8" width="64" height="74" rx="8" fill="#FFFFFF" stroke="#E6D9B5" strokeWidth="2" />
        <rect x="35" y="15" width="50" height="60" rx="4" fill="#F5EFDF" />
        <circle cx="60" cy="36" r="11" fill="#A6852E" opacity="0.85" />
        <path d="M41 68c0-10 8.5-17 19-17s19 7 19 17" fill="#A6852E" opacity="0.65" />
      </svg>
    );
  }
  if (kind === "passport") {
    return (
      <svg viewBox="0 0 120 90" className="h-24 w-32" aria-hidden>
        <rect x="14" y="14" width="92" height="62" rx="7" fill="#FFFFFF" stroke="#E6D9B5" strokeWidth="2" />
        <line x1="60" y1="14" x2="60" y2="76" stroke="#E8E4DA" strokeWidth="1.5" />
        <rect x="22" y="24" width="26" height="32" rx="3" fill="#F5EFDF" stroke="#E6D9B5" strokeWidth="1.5" />
        <circle cx="35" cy="36" r="5" fill="#A6852E" opacity="0.85" />
        <path d="M26 52c0-4.5 4-8 9-8s9 3.5 9 8" fill="#A6852E" opacity="0.6" />
        <rect x="68" y="25" width="28" height="4" rx="2" fill="#A6852E" opacity="0.7" />
        <rect x="68" y="34" width="22" height="3.5" rx="1.75" fill="#E6D9B5" />
        <rect x="68" y="42" width="26" height="3.5" rx="1.75" fill="#E6D9B5" />
        <rect x="22" y="63" width="76" height="3" rx="1.5" fill="#E8E4DA" />
        <rect x="22" y="68" width="60" height="3" rx="1.5" fill="#E8E4DA" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 90" className="h-24 w-32" aria-hidden>
      <rect x="16" y="16" width="88" height="58" rx="8" fill="#FFFFFF" stroke="#E6D9B5" strokeWidth="2" />
      <rect x="24" y="24" width="72" height="10" rx="3" fill="#F5EFDF" />
      <text
        x="60"
        y="31.5"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="#8A6D22"
        letterSpacing="1"
      >
        IDP PERMIT
      </text>
      <rect x="24" y="40" width="22" height="26" rx="3" fill="#F5EFDF" stroke="#E6D9B5" strokeWidth="1.5" />
      <circle cx="35" cy="49" r="4" fill="#A6852E" opacity="0.85" />
      <path d="M28 62c0-3.5 3-6 7-6s7 2.5 7 6" fill="#A6852E" opacity="0.6" />
      <rect x="53" y="42" width="40" height="4" rx="2" fill="#A6852E" opacity="0.6" />
      <rect x="53" y="50" width="32" height="3.5" rx="1.75" fill="#E6D9B5" />
      <rect x="53" y="58" width="36" height="3.5" rx="1.75" fill="#E6D9B5" />
    </svg>
  );
}

export default function SriLankaDrivingPermitPage() {
  return (
    <>
      <PageHero
        eyebrow="Sri Lanka Driving Permit Service"
        title={<>Sri Lanka Driving Permit<br />for Tourists</>}
        image={REAL.customersInShop}
        imagePosition="center 22%"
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

      {/* Introduction: the service in three steps, in the owner's words. */}
      <section id="about-the-service" className={`py-12 md:py-16 ${SECTION_OFFSET}`}>
        <ol data-reveal-stagger className="container-x grid gap-5 md:grid-cols-3">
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
            {REQUIRED_DOCUMENTS.map(({ num, key, title, description }) => (
              <li key={num} className="card relative flex flex-col overflow-hidden p-6">
                <span className="absolute right-5 top-4 text-3xl font-semibold text-gold-soft">
                  {num}
                </span>
                <div className="flex h-28 items-center justify-center rounded-xl bg-paper/80 px-4">
                  <DocumentIllustration kind={key} />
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
