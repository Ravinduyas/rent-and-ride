import MovedTo from "@/components/MovedTo";

// The Bikes page moved to /bike-rental-weligama/. This route stays so old
// links and bookmarks keep working.
export const metadata = { robots: { index: false } };

export default function Page() {
  return <MovedTo href="/bike-rental-weligama/" label="Bike Rental" />;
}
