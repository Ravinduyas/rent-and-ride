import PageHero from "@/components/PageHero";
import VehicleBrowser from "@/components/VehicleBrowser";
import RentalInfo from "@/components/RentalInfo";
import { BIKES } from "@/data/vehicles";
import { REAL } from "@/data/photos";

export const metadata = {
  title: "Motorbike Rental in Weligama from $10/day — Rent & Ride",
  description:
    "Rent a motorbike in Weligama from $10/day — 150cc and 160cc manual bikes for longer rides, with free helmets and help getting your Sri Lankan driving permit.",
};

export default function BikesPage() {
  return (
    <>
      <PageHero
        title={<>Bike Rental<br />in Weligama</>}
        intro="More power for longer rides across the South Coast, Galle, the hill country and Yala — with free helmets and permit help."
        image={REAL.motorbikeByTheSea}
        imagePosition="center 58%"
      />
      <VehicleBrowser
        id="bikes"
        title="Bikes"
        intro="More power for longer rides — Galle, the hill country, Yala."
        vehicles={BIKES}
      />
      <RentalInfo noun="Bike" />
    </>
  );
}
