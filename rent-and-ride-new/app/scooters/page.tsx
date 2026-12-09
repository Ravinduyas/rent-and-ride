import MovedTo from "@/components/MovedTo";

// The Scooters page moved to /scooter-rental-weligama/. This route stays so
// old links and bookmarks keep working.
export const metadata = { robots: { index: false } };

export default function Page() {
  return <MovedTo href="/scooter-rental-weligama/" label="Scooter Rental" />;
}
