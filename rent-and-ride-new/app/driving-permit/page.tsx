import MovedTo from "@/components/MovedTo";

// The Driving Permit page moved to /sri-lanka-driving-permit/. This route stays
// so old links and bookmarks keep working.
export const metadata = { robots: { index: false } };

export default function Page() {
  return <MovedTo href="/sri-lanka-driving-permit/" label="Sri Lanka Driving Permit" />;
}
