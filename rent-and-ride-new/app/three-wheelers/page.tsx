import MovedTo from "@/components/MovedTo";

// The Tuk-Tuks page moved to /tuk-tuk-rental-weligama/. This route stays so
// old links and bookmarks keep working.
export const metadata = { robots: { index: false } };

export default function Page() {
  return <MovedTo href="/tuk-tuk-rental-weligama/" label="Tuk-Tuk Rental" />;
}
