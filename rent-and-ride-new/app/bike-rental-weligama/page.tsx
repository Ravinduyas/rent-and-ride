import RentalLanding from "@/components/RentalLanding";
import { BIKES } from "@/data/vehicles";
import { FAQS } from "@/data/content";
import { REAL } from "@/data/photos";

export const metadata = {
  title: "Bike Rental in Weligama, Sri Lanka | Rent & Ride",
  description:
    "Looking for a bike rental in Weligama? We offer reliable, well-maintained motorbikes at affordable prices, making it easy to explore the beautiful south coast of Sri Lanka.",
};

// The general rental questions; the permit ones live on the Driving Permit page.
const BIKE_FAQS = FAQS.filter((f) => f.topic !== "permit" && !/tuk-tuk/i.test(f.q));

export default function BikeRentalPage() {
  return (
    <RentalLanding
      noun="bike"
      plural="bikes"
      heroTitle={<>Bike Rental<br />in Weligama</>}
      heroIntro="Looking for a bike rental in Weligama? We offer reliable, well-maintained motorbikes at affordable prices, making it easy to explore the beautiful south coast of Sri Lanka. Book your bike and enjoy a convenient way to get around during your stay."
      heroImage={REAL.motorbikeByTheSea}
      heroPosition="center 58%"
      vehicles={BIKES}
      longTermPhoto={{ src: REAL.motorbikeByTheSea, alt: "A black motorbike parked by the sea", position: "center 60%" }}
      nearbyPhotos={[
        { src: REAL.riderPalms, alt: "A rider on a black motorbike by the sea, palm trees behind" },
        { src: REAL.sunsetHelmets, alt: "Two riders in helmets, smiling at sunset", position: "center 70%" },
      ]}
      permitPhoto={{
        src: "/permit/permit-sign.jpg",
        alt: "Traveler smiling with his issued Sri Lankan driving permit beside the Rent & Ride Weligama sign",
        position: "center 20%",
      }}
      drivingPhrase="ride a motorbike"
      faqs={BIKE_FAQS}
    />
  );
}
