import RentalLanding from "@/components/RentalLanding";
import { TUKTUKS } from "@/data/vehicles";
import { FAQS } from "@/data/content";
import { REAL } from "@/data/photos";

export const metadata = {
  title: "Tuk-Tuk Rental in Weligama, Sri Lanka | Rent & Ride",
  description:
    "Looking for a tuk-tuk rental in Weligama? We offer a reliable, well-maintained tuk-tuk at an affordable price, making it easy to explore the beautiful south coast of Sri Lanka.",
};

// The general rental questions (the tuk-tuk one first); the permit ones live
// on the Driving Permit page.
const GENERAL_FAQS = FAQS.filter((f) => f.topic !== "permit");
const TUKTUK_FAQS = [
  ...GENERAL_FAQS.filter((f) => /tuk-tuk/i.test(f.q)),
  ...GENERAL_FAQS.filter((f) => !/tuk-tuk/i.test(f.q)),
];

export default function TukTukRentalPage() {
  return (
    <RentalLanding
      noun="tuk tuk"
      plural="tuk tuks"
      heroTitle={<>Tuk Tuk Rental<br />in Weligama</>}
      heroIntro="Looking for a tuk tuk rental in Weligama? We offer a reliable, well-maintained tuk tuk at an affordable price, making it easy to explore the beautiful south coast of Sri Lanka. Book your tuk tuk and enjoy a convenient way to get around during your stay."
      heroImage={REAL.tuktukGreenCouple}
      heroPosition="center 38%"
      vehicles={TUKTUKS}
      longTermPhoto={{ src: REAL.tuktukGarden, alt: "Two friends with a blue tuk-tuk on a garden lawn", position: "center 30%" }}
      nearbyPhotos={[
        { src: REAL.tuktukBeachTrio, alt: "Three friends with a blue tuk-tuk on a sandy beach" },
        { src: REAL.tuktukTempleGate, alt: "A rider leaning out of a blue tuk-tuk in front of a temple gate", position: "center 75%" },
      ]}
      permitPhoto={{
        src: "/permit/permit-dmt.jpg",
        alt: "Two travelers at Rent & Ride Weligama holding their issued Sri Lankan driving permit",
        position: "center 35%",
      }}
      drivingPhrase="drive a tuk tuk"
      faqs={TUKTUK_FAQS}
    />
  );
}
