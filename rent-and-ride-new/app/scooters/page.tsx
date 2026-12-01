import PageHero from "@/components/PageHero";
import VehicleBrowser from "@/components/VehicleBrowser";
import RentalInfo from "@/components/RentalInfo";
import { SCOOTERS } from "@/data/vehicles";
import { REAL } from "@/data/photos";

export const metadata = {
  title: "Scooter Rental in Weligama from $4/day — Rent & Ride",
  description:
    "Rent a scooter in Weligama from $4/day — automatic, easy to ride, with free helmets and help getting your Sri Lankan driving permit.",
};

export default function ScootersPage() {
  return (
    <>
      <PageHero
        title={<>Scooter Rental<br />in Weligama</>}
        intro="Automatic, easy-to-ride scooters for Weligama, Mirissa and the South Coast — with free helmets and permit help."
        image={REAL.shopSignScooter}
        imagePosition="center 38%"
      />
      <VehicleBrowser
        id="scooters"
        title="Scooters"
        intro="Automatic, easy to ride, and perfect for the coast road."
        vehicles={SCOOTERS}
      />
      <RentalInfo noun="Scooter" />
    </>
  );
}
