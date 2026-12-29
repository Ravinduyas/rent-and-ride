import RentalLanding from "@/components/RentalLanding";
import { SCOOTERS } from "@/data/vehicles";
import { FAQS } from "@/data/content";
import { REAL } from "@/data/photos";

export const metadata = {
  title: "Scooter Rental in Weligama, Sri Lanka | Rent & Ride",
  description:
    "Looking for a scooter rental in Weligama? We offer reliable, well-maintained scooters at affordable prices, making it easy to explore the beautiful south coast of Sri Lanka.",
};

// The general rental questions; the permit ones live on the Driving Permit page.
const SCOOTER_FAQS = FAQS.filter((f) => f.topic !== "permit" && !/tuk-tuk/i.test(f.q));

export default function ScooterRentalPage() {
  return (
    <RentalLanding
      noun="scooter"
      plural="scooters"
      heroTitle={<>Scooter Rental<br />in Weligama</>}
      heroIntro="Looking for a scooter rental in Weligama? We offer reliable, well-maintained scooters at affordable prices, making it easy to explore the beautiful south coast of Sri Lanka. Book your scooter and enjoy a convenient way to get around during your stay."
      // A couple on a red TVS Ntorq by the Rent & Ride sign.
      heroImage="/photos/scooter-hero-couple.jpg"
      heroPosition="center 24%"
      heroClearHeader
      vehicles={SCOOTERS}
      longTermPhoto={{ src: REAL.ntorqRiders, alt: "Two riders on scooters, a grey TVS Ntorq in front", position: "center 20%" }}
      nearbyPhotos={[
        { src: REAL.scooterByTheSea, alt: "A red scooter parked under a tree by the sea", position: "center 70%" },
        { src: REAL.coastSelfie, alt: "A rider's selfie with a red scooter on a coastal path", position: "center 45%" },
      ]}
      permitPhoto={{
        src: "/permit/permit-scooter.jpg",
        alt: "Happy rider giving a thumbs-up on a red scooter with his Sri Lankan driving permit",
        position: "center 30%",
      }}
      drivingPhrase="ride a scooter"
      faqs={SCOOTER_FAQS}
    />
  );
}
