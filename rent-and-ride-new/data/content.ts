import { REAL } from "./photos";
import { SCOOTERS, BIKES, TUKTUKS } from "./vehicles";

export type Review = {
  name: string;
  origin?: string;
  source: "Google" | "Tripadvisor";
  when?: string;
  text: string;
  /** Path under public/ (passed through lib/asset.ts). */
  photo?: string;
  photoAlt?: string;
  /** CSS object-position to keep faces and vehicles framed when cropped. */
  photoPosition?: string;
};

// Genuine guest reviews with customer-submitted photos from Google Reviews.
export const REVIEWS: Review[] = [
  {
    name: "Matilda O'Neill",
    source: "Google",
    photo: "/reviews/matilda-oneill.webp",
    photoAlt: "Matilda O'Neill and her husband riding in a blue tuk-tuk",
    photoPosition: "center 35%",
    text:
      "Fantastic!! We could not recommend this business more!!\n\nThe service was fast and reliable and they went above and beyond to accommodate me and my husband renting a tuk tuk. It was also the best condition tuk tuk of our trip.\n\nWe even ended up having dinner with their lovely family. We felt very lucky to have decided to use this business as it was an absolute highlight of our trip.",
  },
  {
    name: "Alina Damirovna",
    source: "Google",
    photo: "/reviews/alina-damirovna.webp",
    photoAlt: "Alina Damirovna and her partner in helmets riding a scooter",
    photoPosition: "center 58%",
    text:
      "It's a very nice place. The hosts are nice, friendly, sociable - it was nice to meet you. The hosts are always in touch. We rented a motorcycle for 6 days - we rode in Mirissa, Hikkaduwa, Gala. Renting a bike was the best decision! The bike is in good condition. The prices are very pleasant. If we're still here, we'll come for a bike.",
  },
  {
    name: "Joel Cutinho",
    source: "Google",
    photo: "/reviews/joel-cutinho.webp",
    photoAlt: "Joel Cutinho and his partner with their red TVS Ntorq scooter and helmet",
    photoPosition: "center 30%",
    text:
      "Really helpful couple who run a very reliable and trustworthy bike rental business. The bike itself was very comfortable, reasonably priced. Kanishka was very flexible with the arrangement both in terms of documentation and schedule. Easy to coordinate with over WhatsApp. The vehicle itself was arranged in short notice. Genuinely very good people with a big heart. Thank you.",
  },
  {
    name: "Paul Drozd",
    source: "Google",
    photo: "/reviews/paul-drozd.webp",
    photoAlt: "Guest at a café stop with two motorbike helmets on the table",
    photoPosition: "center 25%",
    text:
      "If you're looking to rent a scooter or a motorbike in Sri Lanka — this is the place.\n\nI first came to them just to rent a bike, but it quickly turned into something much more. Sachi and Varuna are not just running a business — they genuinely care about their customers.\n\nAny time I had an issue, they were ready to help immediately, even coming to wherever I was on the island. That level of support is honestly rare. They also helped me with tire changes, adjustments, and small upgrades to make the bike more comfortable for long rides.\n\nTheir prices are very fair, especially considering the level of service and support you get.\n\nBut what really makes this place special is the people. During my stay, we even traveled together and celebrated birthdays — by the end of my trip, they felt more like close friends than a rental service.\n\nSachi and Varuna are some of the kindest, most helpful and genuine people I met in Sri Lanka.\n\nHighly recommended.",
  },
  {
    name: "Sally McLeod",
    source: "Google",
    photo: "/reviews/sally-mcleod.webp",
    photoAlt: "Sally McLeod and friend smiling beside a red Bajaj RE tuk-tuk",
    photoPosition: "center 30%",
    text:
      "Rent and Ride Weligama was wonderful with arranging service for us for a number of destinations throughout our trip to Sri Lanka! We rented a Tuk tuk for the day, also had a private driver for a day trip, and more! They are so accommodating and friendly, and will go out of their way to make sure you have an excellent day with complete satisfaction! Thank youuuu!!!!",
  },
  {
    name: "Vebjørn Solberg",
    source: "Google",
    photo: "/reviews/vebjorn-solberg.webp",
    photoAlt: "Vebjørn Solberg riding a scooter down a leafy road in Weligama",
    photoPosition: "center 55%",
    text:
      "Very smooth! Good communication and good price. Very convenient with scooter in Weligama, and Rent & Ride made the whole process very easy.",
  },
];

export type Faq = { q: string; a: string };

const cheapest = (list: { perDay: number }[]) => Math.min(...list.map((v) => v.perDay));

export const FAQS: Faq[] = [
  {
    q: "Do I need a driving license?",
    a: "Yes. You need a valid licence from your home country that covers motorcycles, plus a Sri Lankan recognition permit. We can arrange the permit for you — see our Driving Permit page.",
  },
  {
    q: "Which vehicles can I rent, and what do they cost?",
    a: `Scooters start at $${cheapest(SCOOTERS)} a day, bikes at $${cheapest(BIKES)} a day, and our tuk-tuk is $${TUKTUKS[0].perDay} a day. Renting by the week is cheaper than paying day by day. See our Scooters, Bikes and Tuk-Tuks pages for every model and price.`,
  },
  {
    q: "How do I book?",
    a: "Press Book Now, choose your vehicle and dates, and send the booking to us on WhatsApp. We reply to confirm availability and the final price. Nothing is charged online.",
  },
  {
    q: "Where do I collect the vehicle?",
    a: "From our shop in Weligama — every rental is picked up and returned there. We're open daily, 7:00 AM to 9:00 PM. Message us on WhatsApp if you need directions.",
  },
  {
    q: "Do you provide helmets?",
    a: "Every rental comes with free helmets — two if you're riding with a passenger.",
  },
  {
    q: "Can I rent for a week or longer?",
    a: "Of course. Weekly rates are cheaper than paying day by day, and we offer monthly prices too. Message us with your dates.",
  },
  {
    q: "Do you provide driving permit assistance?",
    a: "Yes. Send us a copy of your licence and passport and we'll handle the paperwork for the Sri Lankan permit.",
  },
  {
    q: "Can I rent a tuk-tuk?",
    a: "Yes. Our Bajaj RE 4S seats three people and is a great way to see the south coast with friends or family. Message us on WhatsApp and we'll tell you what licence you need and arrange a time to collect it.",
  },
  {
    q: "What are the payment options?",
    a: "Cash in LKR, USD or EUR, or bank transfer. A refundable deposit is taken when you collect the vehicle.",
  },
  {
    q: "What happens if the bike gets damaged?",
    a: "Call or WhatsApp us straight away. For breakdowns we'll come to you; for damage we'll assess it together with you, honestly and on the spot.",
  },
];

/** "Follow Our Journey" strip, the About gallery and (first four) the
 *  Reviews page: real customers and rides from the business's own photos. */
export const GALLERY = [
  { src: REAL.sunsetHelmets, alt: "Two riders in helmets, smiling at sunset" },
  { src: REAL.tuktukBeachTrio, alt: "Three friends with a blue tuk-tuk on the beach" },
  { src: REAL.riderPalms, alt: "A rider on a black motorbike by the sea, palm trees behind" },
  { src: REAL.cafeStop, alt: "Two riders at a roadside café with their scooter" },
  { src: REAL.redTuktuk, alt: "Two riders in a red tuk-tuk" },
  { src: REAL.tuktukGarden, alt: "Two friends with a blue tuk-tuk on a garden lawn" },
  { src: REAL.motorbikeByTheSea, alt: "A black motorbike parked by the sea" },
  { src: REAL.shopTuktukFriends, alt: "Two friends with a tuk-tuk outside the Rent & Ride shop" },
];

/** Home "Follow Our Journey" grid: the gallery plus four more, so wide screens
 *  fill six columns by two rows. */
export const HOME_GALLERY = [
  ...GALLERY,
  { src: REAL.tuktukBeachFriends, alt: "Three friends posing with a blue tuk-tuk on the beach" },
  { src: REAL.coastSelfie, alt: "A rider's selfie with a red scooter on a coastal path" },
  { src: REAL.ntorqRiders, alt: "Two riders on scooters, a grey TVS Ntorq in front" },
  { src: REAL.scooterByTheSea, alt: "A red scooter parked under a tree by the sea" },
];

/**
 * Home hero slideshow, shown in this order, each for a few seconds.
 * `position` is the CSS object-position that keeps the people and the shop
 * sign in frame when the photo is cropped to the hero's shape.
 * (The old hero photo, REAL.ridersRedScooters, is still in public/photos but
 * no longer used here.)
 */
export const HERO_SLIDES = [
  { src: REAL.heroFriendsTuktuk, alt: "Three friends beside a blue tuk-tuk and the Rent & Ride sign", position: "center 30%" },
  { src: REAL.heroRidersNtorq, alt: "Two riders on scooters at the roadside outside the Rent & Ride shop", position: "center 50%" },
  { src: REAL.heroCoupleScooter, alt: "A couple with a red scooter in front of the Rent & Ride sign", position: "center 45%" },
];

/** Default inner-page banner; pages pass their own where it fits. */
export const PAGE_HERO = REAL.scooterByTheSea;
