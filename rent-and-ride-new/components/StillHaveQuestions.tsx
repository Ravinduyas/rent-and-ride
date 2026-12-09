import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/site";

/** The box under an FAQ list: a nudge to ask us on WhatsApp. */
export default function StillHaveQuestions({ className = "" }: { className?: string }) {
  return (
    <div
      data-reveal
      className={`rounded-2xl border border-gold-line bg-gold-soft/75 px-6 py-8 text-center ${className}`}
    >
      <h3 className="text-lg font-semibold text-ink">Still have questions?</h3>
      <p className="mt-2 text-sm leading-6 text-ink-soft">
        Contact us on WhatsApp. We&apos;re happy to help!
      </p>
      <a
        href={whatsappLink("Hi Rent & Ride! I have a question.")}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp mt-5 w-full sm:w-auto"
      >
        <FaWhatsapp size={18} /> Chat on WhatsApp
      </a>
    </div>
  );
}
